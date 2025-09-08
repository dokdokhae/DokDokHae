FROM openjdk:17-jdk-slim

# Gradle 빌드 산출물 복사
COPY build/libs/*.jar app.jar

ENTRYPOINT ["java","-jar","/app.jar"]