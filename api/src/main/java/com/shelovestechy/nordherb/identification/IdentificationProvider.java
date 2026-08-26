package com.shelovestechy.nordherb.identification;

import java.io.IOException;
import org.springframework.web.multipart.MultipartFile;

public interface IdentificationProvider {
    IdentificationResponse identify(MultipartFile image, String language) throws IOException;
}
