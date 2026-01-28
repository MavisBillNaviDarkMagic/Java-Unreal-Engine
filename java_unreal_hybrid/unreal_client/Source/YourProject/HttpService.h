#pragma once

#include "CoreMinimal.h"
#include "GameFramework/Actor.h"
#include "Http.h"
#include "HAL/PlatformProcess.h"
#include "HttpService.generated.h"

UCLASS()
class YOURPROJECT_API AHttpService : public AActor
{
    GENERATED_BODY()

public:
    AHttpService();

protected:
    virtual void BeginPlay() override;
    virtual void EndPlay(const EEndPlayReason::Type EndPlayReason) override;

public:
    virtual void Tick(float DeltaTime) override;

private:
    void SendPlayerData(const FString& PlayerData);

    void OnPlayerDataResponse(FHttpRequestPtr Request, FHttpResponsePtr Response, bool bWasSuccessful);

    void StartJavaServer();
    void StopJavaServer();

    float SendDataTimer;

    FProcHandle JavaServerProcessHandle;
};