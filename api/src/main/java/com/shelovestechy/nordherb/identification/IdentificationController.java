package com.shelovestechy.nordherb.identification;

import jakarta.servlet.http.HttpServletRequest;
import java.io.IOException;
import java.util.Set;
import org.springframework.http.HttpStatus;
import org.springframework.web.bind.annotation.PostMapping;
import org.springframework.web.bind.annotation.RequestHeader;
import org.springframework.web.bind.annotation.RequestParam;
import org.springframework.web.bind.annotation.RestController;
import org.springframework.web.multipart.MultipartFile;
import org.springframework.web.server.ResponseStatusException;

@RestController
class IdentificationController {

    private static final long MAX_IMAGE_SIZE = 10L * 1024 * 1024;
    private static final Set<String> ALLOWED_TYPES = Set.of("image/jpeg", "image/png");

    private final IdentificationProvider provider;
    private final DailyLimitService dailyLimit;

    IdentificationController(IdentificationProvider provider, DailyLimitService dailyLimit) {
        this.provider = provider;
        this.dailyLimit = dailyLimit;
    }

    @PostMapping(path = "/api/v1/identifications", consumes = "multipart/form-data")
    IdentificationResponse identify(
            @RequestParam("image") MultipartFile image,
            @RequestParam(name = "language", defaultValue = "en") String language,
            @RequestHeader(name = "X-Device-ID", required = false) String deviceId,
            HttpServletRequest request) throws IOException {
        validate(image);
        String clientId = deviceId == null || deviceId.isBlank() ? request.getRemoteAddr() : deviceId;
        dailyLimit.checkAllowed(clientId);

        IdentificationResponse response = provider.identify(image, language);
        int remaining = dailyLimit.recordUse(clientId);
        return new IdentificationResponse(response.mode(), response.suggestions(), remaining);
    }

    private static void validate(MultipartFile image) {
        if (image.isEmpty()) {
            throw new ResponseStatusException(HttpStatus.BAD_REQUEST, "Image is required");
        }
        if (image.getSize() > MAX_IMAGE_SIZE) {
            throw new ResponseStatusException(HttpStatus.PAYLOAD_TOO_LARGE, "Image must be 10 MB or smaller");
        }
        if (!ALLOWED_TYPES.contains(image.getContentType())) {
            throw new ResponseStatusException(HttpStatus.UNSUPPORTED_MEDIA_TYPE, "Only JPEG and PNG images are supported");
        }
    }
}
