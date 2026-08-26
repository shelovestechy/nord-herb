package com.shelovestechy.nordherb.identification;

import org.springframework.beans.factory.annotation.Value;
import org.springframework.context.annotation.Bean;
import org.springframework.context.annotation.Configuration;
import org.springframework.web.client.RestClient;

@Configuration
class IdentificationConfiguration {

    @Bean
    IdentificationProvider identificationProvider(
            @Value("${nordherb.plantnet.api-key:}") String apiKey) {
        if (apiKey == null || apiKey.isBlank()) {
            return new MockIdentificationProvider();
        }
        return new PlantNetIdentificationProvider(RestClient.builder(), apiKey);
    }
}
