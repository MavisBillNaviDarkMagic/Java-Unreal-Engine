#include "HttpService.h"
#include "Json.h"
#include "Engine/Engine.h"

AHttpService::AHttpService()
{
    PrimaryActorTick.bCanEverTick = true;
    SendDataTimer = 0.0f;
}

void AHttpService::BeginPlay()
{
    Super::BeginPlay();
    StartJavaServer();
}

void AHttpService::EndPlay(const EEndPlayReason::Type EndPlayReason)
{
    Super::EndPlay(EndPlayReason);
    StopJavaServer();
}

void AHttpService::Tick(float DeltaTime)
{
    Super::Tick(DeltaTime);

    SendDataTimer += DeltaTime;
    if (SendDataTimer >= 2.0f)
    {
        SendDataTimer = 0.0f;

        TSharedPtr<FJsonObject> JsonObject = MakeShareable(new FJsonObject);
        JsonObject->SetNumberField("x", GetWorld()->GetFirstPlayerController()->GetPawn()->GetActorLocation().X);
        JsonObject->SetNumberField("y", GetWorld()->GetFirstPlayerController()->GetPawn()->GetActorLocation().Y);
        JsonObject->SetNumberField("z", GetWorld()->GetFirstPlayerController()->GetPawn()->GetActorLocation().Z);

        FString JsonString;
        TSharedRef<TJsonWriter<>> Writer = TJsonWriterFactory<>::Create(&JsonString);
        FJsonSerializer::Serialize(JsonObject.ToSharedRef(), Writer);

        if (GEngine)
        {
            GEngine->AddOnScreenDebugMessage(-1, 2.0f, FColor::Yellow, FString::Printf(TEXT("Sending data: %s"), *JsonString));
        }

        SendPlayerData(JsonString);
    }
}

void AHttpService::SendPlayerData(const FString& PlayerData)
{
    TSharedRef<IHttpRequest, ESPMode::ThreadSafe> HttpRequest = FHttpModule::Get().CreateRequest();
    HttpRequest->SetVerb("POST");
    HttpRequest->SetHeader("Content-Type", "application/json");
    HttpRequest->SetURL("http://localhost:8080/player-data");
    HttpRequest->SetContentAsString(PlayerData);
    HttpRequest->OnProcessRequestComplete().BindUObject(this, &AHttpService::OnPlayerDataResponse);
    HttpRequest->ProcessRequest();
}

void AHttpService::OnPlayerDataResponse(FHttpRequestPtr Request, FHttpResponsePtr Response, bool bWasSuccessful)
{
    if (bWasSuccessful && Response.IsValid())
    {
        UE_LOG(LogTemp, Warning, TEXT("Received response: %s"), *Response->GetContentAsString());
        if (GEngine)
        {
            GEngine->AddOnScreenDebugMessage(-1, 2.0f, FColor::Green, FString::Printf(TEXT("Received response: %s"), *Response->GetContentAsString()));
        }
    }
    else
    {
        UE_LOG(LogTemp, Warning, TEXT("HTTP request failed."));
        if (GEngine)
        {
            GEngine->AddOnScreenDebugMessage(-1, 2.0f, FColor::Red, TEXT("HTTP request failed."));
        }
    }
}

void AHttpService::StartJavaServer()
{
    FString ProjectPath = FPaths::ProjectDir();
    FString JavaServerPath = FPaths::Combine(*ProjectPath, TEXT("../java_unreal_hybrid/java_server"));

#if PLATFORM_WINDOWS
    FString Command = TEXT("mvn.cmd");
#else
    FString Command = TEXT("mvn");
#endif

    FString Args = TEXT("spring-boot:run");

    JavaServerProcessHandle = FPlatformProcess::CreateProc(*Command, *Args, true, false, false, nullptr, 0, *JavaServerPath, nullptr);

    if (JavaServerProcessHandle.IsValid())
    {
        UE_LOG(LogTemp, Warning, TEXT("Java server started."));
        if (GEngine)
        {
            GEngine->AddOnScreenDebugMessage(-1, 5.f, FColor::Green, TEXT("Java server started."));
        }
    }
    else
    {
        UE_LOG(LogTemp, Warning, TEXT("Failed to start Java server."));
        if (GEngine)
        {
            GEngine->AddOnScreenDebugMessage(-1, 5.f, FColor::Red, TEXT("Failed to start Java server."));
        }
    }
}

void AHttpService::StopJavaServer()
{
    if (JavaServerProcessHandle.IsValid())
    {
        FPlatformProcess::TerminateProc(JavaServerProcessHandle);
        FPlatformProcess::CloseProc(JavaServerProcessHandle);
        UE_LOG(LogTemp, Warning, TEXT("Java server stopped."));
    }
}