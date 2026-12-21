package com.programacion.web.rest01;

import jakarta.ws.rs.SeBootstrap;

public class Main {
    public static void main(String[] args) throws Exception {
        SeBootstrap.Configuration config = SeBootstrap.Configuration.builder()
                .host("0.0.0.0")
                .port(8080)
                .protocol("http")
                .build();
        SeBootstrap.start(MyApplication.class, config)
                .thenAccept(instance -> {
                    System.out.println(instance);
                    var uri = instance.configuration().baseUri();
                    System.out.println("Server started at: " + uri);
                }).exceptionally(ex -> {
                    System.err.println("Failed to start server: " + ex.getMessage());
                    ex.printStackTrace();
                    return null;
                });

        Thread.currentThread().join();
//        SeBootstrap.start(MyApplication.class,config)
//                .toCompletableFuture().get();
    }
}