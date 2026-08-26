package com.shelovestechy.nordherb.identification;

public record IdentificationSuggestion(
        String scientificName,
        String commonName,
        double confidence) {
}
