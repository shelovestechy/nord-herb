package com.shelovestechy.nordherb.identification;

import java.util.List;
import org.springframework.web.multipart.MultipartFile;

final class MockIdentificationProvider implements IdentificationProvider {

    @Override
    public IdentificationResponse identify(MultipartFile image, String language) {
        boolean finnish = "fi".equalsIgnoreCase(language);
        return new IdentificationResponse(
                "demo",
                List.of(
                        new IdentificationSuggestion("Urtica dioica", finnish ? "Nokkonen" : "Stinging Nettle", 0.82),
                        new IdentificationSuggestion("Urtica urens", finnish ? "Rautanokkonen" : "Small Nettle", 0.11),
                        new IdentificationSuggestion("Lamium album", finnish ? "Valkopeippi" : "White Dead-nettle", 0.05)),
                null);
    }
}
