export declare class Lunar {
    can: string;
    chi: string;
    constructor(can: string, chi: string);
    toString(): string;
}
export declare class LunarDate {
    year: number;
    month: number;
    date: number;
    daysInMonth: number;
    lunarHour: Lunar;
    lunarDate: Lunar;
    lunarMonth: Lunar;
    lunarYear: Lunar;
    isLeap: boolean;
    isVegetarianDay: boolean;
    holiday: string | null;
    luckyHours: string | null;
    solarTerm: string | null;
    private julian;
    /** @param timezone UTC offset the lunar date is computed for. Defaults to Vietnam (UTC+7). */
    constructor(year: number, month: number, date: number, timezone?: number);
    constructor(date: Date, timezone?: number);
    constructor(timezone?: number);
    getYear(): number;
    getMonth(): number;
    getDate(): number;
    getDaysInMonth(): number;
    getLunarYear(): string;
    getLunarMonth(): string;
    getLunarDate(): string;
    toString(): string;
    private _getLunarYear;
    private _getLunarMonth;
    private _getLunarDate;
    private _getLunarHour;
    private _getHoliday;
    private _getLuckyHours;
    private _getSolarTerm;
    private _checkVegetarianDay;
}
