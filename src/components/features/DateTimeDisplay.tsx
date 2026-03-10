'use client';

import { useEffect, useState } from 'react';
import { Calendar, Clock } from 'lucide-react';

interface HijriDate {
    day: string;
    month: string;
    year: string;
}

interface FormattedDate {
    weekday: string;
    date: string; // DD.MM.YYYY format
}

function getHijriDate(date: Date): HijriDate {
    // Use Intl API for Hijri date conversion
    const hijriFormatter = new Intl.DateTimeFormat('en-US-u-ca-islamic', {
        day: 'numeric',
        month: 'long',
        year: 'numeric',
    });

    const parts = hijriFormatter.formatToParts(date);
    const day = parts.find((p) => p.type === 'day')?.value || '';
    const month = parts.find((p) => p.type === 'month')?.value || '';
    const year = parts.find((p) => p.type === 'year')?.value || '';

    return { day, month, year };
}

function getGregorianDate(date: Date): FormattedDate {
    const weekday = new Intl.DateTimeFormat('en-US', {
        weekday: 'long',
    }).format(date);

    const day = String(date.getDate()).padStart(2, '0');
    const month = String(date.getMonth() + 1).padStart(2, '0');
    const year = date.getFullYear();

    return {
        weekday,
        date: `${day}.${month}.${year}`,
    };
}

function getTime(date: Date): string {
    return new Intl.DateTimeFormat('id-ID', {
        hour: '2-digit',
        minute: '2-digit',
        hour12: false,
    }).format(date);
}

export function DateTimeDisplay() {
    const [hijri, setHijri] = useState<HijriDate | null>(null);
    const [gregorian, setGregorian] = useState<FormattedDate | null>(null);
    const [time, setTime] = useState<string>('');

    useEffect(() => {
        // Initialize on client side only
        const now = new Date();
        setHijri(getHijriDate(now));
        setGregorian(getGregorianDate(now));
        setTime(getTime(now));

        // Update time every second
        const interval = setInterval(() => {
            const newDate = new Date();
            setTime(getTime(newDate));

            // Update date at midnight
            if (newDate.getHours() === 0 && newDate.getMinutes() === 0) {
                setHijri(getHijriDate(newDate));
                setGregorian(getGregorianDate(newDate));
            }
        }, 1000);

        return () => clearInterval(interval);
    }, []);

    if (!hijri || !gregorian) {
        return (
            <div className="animate-pulse rounded-2xl bg-card p-4 shadow-soft">
                <div className="h-4 w-32 rounded bg-muted mb-2"></div>
                <div className="h-3 w-48 rounded bg-muted"></div>
            </div>
        );
    }

    return (
        <div className="rounded-2xl bg-gradient-to-br from-primary-50 to-primary-100/50 p-4 shadow-soft">
            {/* Time Display */}
            <div className="flex items-center gap-2 mb-3">
                <Clock className="h-5 w-5 text-primary-500" />
                <span className="text-3xl font-semibold text-foreground tabular-nums">
                    {time}
                </span>
            </div>

            {/* Combined Date Display */}
            <div className="flex items-start gap-2">
                <Calendar className="h-4 w-4 text-primary-500 mt-0.5" />
                <div className="text-sm">
                    <span className="text-foreground font-medium">
                        {gregorian.weekday}, {gregorian.date}
                    </span>
                    <span className="text-muted-foreground mx-2">/</span>
                    <span className="text-primary-600 font-medium">
                        {hijri.day} {hijri.month} {hijri.year}H
                    </span>
                </div>
            </div>
        </div>
    );
}

export function CompactDateDisplay() {
    const [hijri, setHijri] = useState<HijriDate | null>(null);
    const [gregorian, setGregorian] = useState<FormattedDate | null>(null);
    const [time, setTime] = useState<string>('');

    useEffect(() => {
        const now = new Date();
        setHijri(getHijriDate(now));
        setGregorian(getGregorianDate(now));
        setTime(getTime(now));

        const interval = setInterval(() => {
            const newDate = new Date();
            setTime(getTime(newDate));
            if (newDate.getHours() === 0 && newDate.getMinutes() === 0) {
                setHijri(getHijriDate(newDate));
                setGregorian(getGregorianDate(newDate));
            }
        }, 1000);

        return () => clearInterval(interval);
    }, []);

    if (!hijri || !gregorian) {
        return null;
    }

    return (
        <div className="flex flex-col items-end">
            <span className="text-lg font-semibold text-foreground tabular-nums">
                {time}
            </span>
            <span className="text-[10px] text-muted-foreground">
                {gregorian.date}
            </span>
            <span className="text-[10px] text-primary-600 font-medium">
                {hijri.day} {hijri.month}
            </span>
        </div>
    );
}
