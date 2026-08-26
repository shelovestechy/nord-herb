FROM maven:3.9-eclipse-temurin-21-noble AS build

WORKDIR /workspace
COPY . .
RUN mvn -B -DskipTests package

FROM eclipse-temurin:21-jre-noble

WORKDIR /app
COPY --from=build /workspace/target/nordherb-api-*.jar app.jar

EXPOSE 8080
ENTRYPOINT ["java", "-jar", "/app/app.jar"]
