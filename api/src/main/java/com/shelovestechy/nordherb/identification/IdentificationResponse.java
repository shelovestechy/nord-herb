package com.shelovestechy.nordherb.identification;

import java.util.List;

public record IdentificationResponse(
        String mode,
        List<IdentificationSuggestion> suggestions,
        Integer remainingDailyIdentifications) {
}
