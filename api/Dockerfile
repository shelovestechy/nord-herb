FROM mcr.microsoft.com/java/jdk:21-zulu-ubuntu AS build

WORKDIR /workspace
COPY . .
RUN chmod +x mvnw && ./mvnw -B -DskipTests package

FROM mcr.microsoft.com/java/jre:21-zulu-ubuntu

WORKDIR /app
COPY --from=build /workspace/target/nordherb-api-*.jar app.jar

EXPOSE 8080
ENTRYPOINT ["java", "-jar", "/app/app.jar"]
