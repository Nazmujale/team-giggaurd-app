package com.gg.gigguarddev;

import jakarta.annotation.PostConstruct;
import org.springframework.boot.SpringApplication;
import org.springframework.boot.autoconfigure.SpringBootApplication;
import org.springframework.scheduling.annotation.EnableScheduling;

import java.util.TimeZone;

@SpringBootApplication
@EnableScheduling
public class GigGuardDevApplication {

    @PostConstruct
    public void init() {
        // Setting Spring Boot default timezone
        TimeZone.setDefault(TimeZone.getTimeZone("Europe/Dublin"));
    }

    public static void main(String[] args) {
        SpringApplication.run(GigGuardDevApplication.class, args);
    }

}
