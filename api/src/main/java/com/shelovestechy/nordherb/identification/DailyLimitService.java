package com.shelovestechy.nordherb.identification;

import java.time.Clock;
import java.time.LocalDate;
import java.time.ZoneOffset;
import java.util.HashMap;
import java.util.Map;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.beans.factory.annotation.Value;
import org.springframework.http.HttpStatus;
import org.springframework.stereotype.Service;
import org.springframework.web.server.ResponseStatusException;

@Service
class DailyLimitService {

    private final int dailyLimit;
    private final Clock clock;
    private final Map<String, Usage> usageByClient = new HashMap<>();

    @Autowired
    DailyLimitService(@Value("${nordherb.identification.daily-limit:5}") int dailyLimit) {
        this(dailyLimit, Clock.systemUTC());
    }

    DailyLimitService(int dailyLimit, Clock clock) {
        this.dailyLimit = dailyLimit;
        this.clock = clock;
    }

    synchronized void checkAllowed(String clientId) {
        Usage usage = currentUsage(clientId);
        if (usage.count() >= dailyLimit) {
            throw new ResponseStatusException(HttpStatus.TOO_MANY_REQUESTS, "Daily identification limit reached");
        }
    }

    synchronized int recordUse(String clientId) {
        Usage usage = currentUsage(clientId);
        int nextCount = usage.count() + 1;
        usageByClient.put(clientId, new Usage(today(), nextCount));
        return Math.max(0, dailyLimit - nextCount);
    }

    private Usage currentUsage(String clientId) {
        Usage usage = usageByClient.get(clientId);
        return usage == null || !usage.date().equals(today()) ? new Usage(today(), 0) : usage;
    }

    private LocalDate today() {
        return LocalDate.now(clock.withZone(ZoneOffset.UTC));
    }

    private record Usage(LocalDate date, int count) {
    }
}
