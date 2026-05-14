plugins {
    java
    id("org.springframework.boot") version "3.5.15-SNAPSHOT"
    id("io.spring.dependency-management") version "1.1.7"
}

group = "com.gg"
version = "0.0.1-SNAPSHOT"
description = "gig-guard-dev"

java {
    toolchain {
        languageVersion = JavaLanguageVersion.of(21)
    }
}

repositories {
    mavenCentral()
    maven { url = uri("https://repo.spring.io/snapshot") }
}

dependencies {
    // Add this for SQLite support
    implementation("org.springframework:spring-context:6.2.16")
    implementation("org.xerial:sqlite-jdbc:3.46.0.0")
    implementation ("org.hibernate.orm:hibernate-community-dialects")
    //testImplementation 'org.springframework.boot:spring-boot-starter-test'
    implementation("org.springframework.boot:spring-boot-starter-data-jpa")
    runtimeOnly("com.mysql:mysql-connector-j")
    implementation("org.springframework.boot:spring-boot-starter-thymeleaf")
    implementation("org.springframework.boot:spring-boot-starter-validation")
    implementation("org.springframework.boot:spring-boot-starter-web")
    compileOnly("org.projectlombok:lombok")
    runtimeOnly("org.xerial:sqlite-jdbc")
    // MySQL Connector/J
    runtimeOnly("com.mysql:mysql-connector-j:8.3.0")
    annotationProcessor("org.projectlombok:lombok")
    testImplementation("org.springframework.boot:spring-boot-starter-test")
    testCompileOnly("org.projectlombok:lombok")
    testRuntimeOnly("org.junit.platform:junit-platform-launcher")
    testAnnotationProcessor("org.projectlombok:lombok")


}

tasks.withType<Test> {
    useJUnitPlatform()
}
