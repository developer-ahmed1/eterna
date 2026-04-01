// Rate limiting utility for AI generation/editing

const RATE_LIMIT_KEY = 'eterna_generation_limit';
const MAX_GENERATIONS = 5;
const RESET_PERIOD = 24 * 60 * 60 * 1000; // 24 hours

export interface RateLimitData {
    count: number;
    resetTime: number;
}

export const checkRateLimit = (): { allowed: boolean; remaining: number; resetTime: number } => {
    try {
        const stored = localStorage.getItem(RATE_LIMIT_KEY);
        const now = Date.now();

        if (!stored) {
            // First time user
            const data: RateLimitData = {
                count: 0,
                resetTime: now + RESET_PERIOD
            };
            localStorage.setItem(RATE_LIMIT_KEY, JSON.stringify(data));
            return { allowed: true, remaining: MAX_GENERATIONS, resetTime: data.resetTime };
        }

        const data: RateLimitData = JSON.parse(stored);

        // Check if we need to reset
        if (now >= data.resetTime) {
            const newData: RateLimitData = {
                count: 0,
                resetTime: now + RESET_PERIOD
            };
            localStorage.setItem(RATE_LIMIT_KEY, JSON.stringify(newData));
            return { allowed: true, remaining: MAX_GENERATIONS, resetTime: newData.resetTime };
        }

        // Check if limit reached
        if (data.count >= MAX_GENERATIONS) {
            return { allowed: false, remaining: 0, resetTime: data.resetTime };
        }

        return { allowed: true, remaining: MAX_GENERATIONS - data.count, resetTime: data.resetTime };

    } catch (error) {
        console.error('Rate limit check error:', error);
        return { allowed: true, remaining: MAX_GENERATIONS, resetTime: Date.now() + RESET_PERIOD };
    }
};

export const incrementRateLimit = (): void => {
    try {
        const stored = localStorage.getItem(RATE_LIMIT_KEY);

        if (!stored) {
            const data: RateLimitData = {
                count: 1,
                resetTime: Date.now() + RESET_PERIOD
            };
            localStorage.setItem(RATE_LIMIT_KEY, JSON.stringify(data));
            return;
        }

        const data: RateLimitData = JSON.parse(stored);
        data.count += 1;
        localStorage.setItem(RATE_LIMIT_KEY, JSON.stringify(data));

    } catch (error) {
        console.error('Rate limit increment error:', error);
    }
};

export const getRemainingTime = (resetTime: number): string => {
    const now = Date.now();
    const diff = resetTime - now;

    if (diff <= 0) return '0 hours';

    const hours = Math.floor(diff / (60 * 60 * 1000));
    const minutes = Math.floor((diff % (60 * 60 * 1000)) / (60 * 1000));

    if (hours > 0) {
        return `${hours} hour${hours > 1 ? 's' : ''} ${minutes} min`;
    }
    return `${minutes} minute${minutes > 1 ? 's' : ''}`;
};
