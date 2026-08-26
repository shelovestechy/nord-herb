package com.shelovestechy.nordherb.identification;

import com.fasterxml.jackson.annotation.JsonIgnoreProperties;
import java.io.IOException;
import java.util.List;
import org.springframework.core.io.ByteArrayResource;
import org.springframework.http.HttpEntity;
import org.springframework.http.HttpHeaders;
import org.springframework.http.MediaType;
import org.springframework.util.LinkedMultiValueMap;
import org.springframework.util.MultiValueMap;
import org.springframework.web.client.RestClient;
import org.springframework.web.multipart.MultipartFile;

final class PlantNetIdentificationProvider implements IdentificationProvider {

    private final RestClient client;
    private final String apiKey;

    PlantNetIdentificationProvider(RestClient.Builder builder, String apiKey) {
        this.client = builder.baseUrl("https://my-api.plantnet.org").build();
        this.apiKey = apiKey;
    }

    @Override
    public IdentificationResponse identify(MultipartFile image, String language) throws IOException {
        HttpHeaders imageHeaders = new HttpHeaders();
        imageHeaders.setContentType(MediaType.parseMediaType(image.getContentType()));

        MultiValueMap<String, Object> body = new LinkedMultiValueMap<>();
        body.add("images", new HttpEntity<>(
                new NamedByteArrayResource(image.getBytes(), safeFilename(image)),
                imageHeaders));

        PlantNetResponse response = client.post()
                .uri(uri -> uri.path("/v2/identify/all")
                        .queryParam("api-key", apiKey)
                        .queryParam("lang", normalizeLanguage(language))
                        .queryParam("nb-results", 3)
                        .build())
                .contentType(MediaType.MULTIPART_FORM_DATA)
                .body(body)
                .retrieve()
                .body(PlantNetResponse.class);

        if (response == null || response.results() == null) {
            throw new IllegalStateException("Pl@ntNet returned an empty response");
        }

        List<IdentificationSuggestion> suggestions = response.results().stream()
                .limit(3)
                .map(result -> new IdentificationSuggestion(
                        result.species().scientificNameWithoutAuthor(),
                        commonName(result.species()),
                        result.score()))
                .toList();

        return new IdentificationResponse("live", suggestions, response.remainingIdentificationRequests());
    }

    private static String commonName(PlantNetSpecies species) {
        if (species.commonNames() == null || species.commonNames().isEmpty()) {
            return species.scientificNameWithoutAuthor();
        }
        return species.commonNames().getFirst();
    }

    private static String normalizeLanguage(String language) {
        return "fi".equalsIgnoreCase(language) ? "fi" : "en";
    }

    private static String safeFilename(MultipartFile image) {
        return MediaType.IMAGE_PNG_VALUE.equals(image.getContentType()) ? "plant.png" : "plant.jpg";
    }

    private static final class NamedByteArrayResource extends ByteArrayResource {
        private final String filename;

        private NamedByteArrayResource(byte[] bytes, String filename) {
            super(bytes);
            this.filename = filename;
        }

        @Override
        public String getFilename() {
            return filename;
        }
    }

    @JsonIgnoreProperties(ignoreUnknown = true)
    private record PlantNetResponse(List<PlantNetResult> results, Integer remainingIdentificationRequests) {
    }

    @JsonIgnoreProperties(ignoreUnknown = true)
    private record PlantNetResult(double score, PlantNetSpecies species) {
    }

    @JsonIgnoreProperties(ignoreUnknown = true)
    private record PlantNetSpecies(String scientificNameWithoutAuthor, List<String> commonNames) {
    }
}
