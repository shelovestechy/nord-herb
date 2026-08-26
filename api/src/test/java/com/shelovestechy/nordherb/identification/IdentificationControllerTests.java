package com.shelovestechy.nordherb.identification;

import static org.assertj.core.api.Assertions.assertThat;
import static org.assertj.core.api.Assertions.assertThatThrownBy;

import java.nio.charset.StandardCharsets;
import org.junit.jupiter.api.Test;
import org.springframework.http.HttpStatus;
import org.springframework.mock.web.MockHttpServletRequest;
import org.springframework.mock.web.MockMultipartFile;
import org.springframework.web.server.ResponseStatusException;

class IdentificationControllerTests {

    @Test
    void returnsThreeDemoSuggestionsAndRemainingDailyUses() throws Exception {
        IdentificationController controller = new IdentificationController(
                new MockIdentificationProvider(),
                new DailyLimitService(5, java.time.Clock.systemUTC()));

        IdentificationResponse response = controller.identify(
                image("image/jpeg"), "fi", "test-device", new MockHttpServletRequest());

        assertThat(response.mode()).isEqualTo("demo");
        assertThat(response.suggestions()).hasSize(3);
        assertThat(response.suggestions().getFirst().scientificName()).isEqualTo("Urtica dioica");
        assertThat(response.remainingDailyIdentifications()).isEqualTo(4);
    }

    @Test
    void rejectsUnsupportedImageTypes() {
        IdentificationController controller = new IdentificationController(
                new MockIdentificationProvider(),
                new DailyLimitService(5, java.time.Clock.systemUTC()));

        assertThatThrownBy(() -> controller.identify(
                image("image/gif"), "en", "test-device", new MockHttpServletRequest()))
                .isInstanceOfSatisfying(ResponseStatusException.class,
                        exception -> assertThat(exception.getStatusCode()).isEqualTo(HttpStatus.UNSUPPORTED_MEDIA_TYPE));
    }

    @Test
    void blocksTheSixthIdentificationForTheSameClient() throws Exception {
        DailyLimitService limit = new DailyLimitService(5, java.time.Clock.systemUTC());
        IdentificationController controller = new IdentificationController(
                new MockIdentificationProvider(), limit);
        MockHttpServletRequest request = new MockHttpServletRequest();

        for (int count = 0; count < 5; count++) {
            controller.identify(image("image/png"), "en", "one-device", request);
        }

        assertThatThrownBy(() -> controller.identify(image("image/png"), "en", "one-device", request))
                .isInstanceOfSatisfying(ResponseStatusException.class,
                        exception -> assertThat(exception.getStatusCode()).isEqualTo(HttpStatus.TOO_MANY_REQUESTS));
    }

    private static MockMultipartFile image(String contentType) {
        return new MockMultipartFile(
                "image", "plant.jpg", contentType,
                "not-a-real-photo-but-enough-for-the-mock".getBytes(StandardCharsets.UTF_8));
    }
}
