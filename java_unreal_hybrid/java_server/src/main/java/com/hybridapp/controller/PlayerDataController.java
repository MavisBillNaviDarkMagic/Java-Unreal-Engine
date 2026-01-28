package com.hybridapp.controller;

import com.hybridapp.model.PlayerState;
import org.springframework.web.bind.annotation.PostMapping;
import org.springframework.web.bind.annotation.RequestBody;
import org.springframework.web.bind.annotation.RestController;

@RestController
public class PlayerDataController {

    @PostMapping("/player-data")
    public PlayerState playerData(@RequestBody PlayerState playerState) {
        // Process the player state data here
        System.out.println("Received player state: " + playerState.getX() + ", " + playerState.getY() + ", " + playerState.getZ());
        return playerState;
    }
}