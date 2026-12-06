# Exact configured formulas (Google Sheets, semicolon separators)

## D4

```text
=IFERROR(VALUE(LEFT(B4;2))*60+VALUE(RIGHT(B4;2));-1)
```

## D5

```text
=IFERROR(D4+B5;-1)
```

## D6

```text
=IFERROR(VALUE(LEFT(B7;2))*60+VALUE(RIGHT(B7;2));-1)
```

## D7

```text
=IFERROR(AND(REGEXMATCH(TO_TEXT(B4);"^([01][0-9]|2[0-3]):[0-5][0-9]$");REGEXMATCH(TO_TEXT(B7);"^([01][0-9]|2[0-3]):[0-5][0-9]$");ISNUMBER(B5);B5=INT(B5);B5>0;D5<=1440;OR(B6="yes";B6="no"));FALSE)
```

## B9

```text
=B10="available"
```

## B10

```text
=IFS(NOT(D7);"invalid_time";D4<=D6;"past_time";B5>120;"too_long";B6="yes";"room_blocked";OR(AND(D4<$H$5;D5>$G$5);AND(D4<$H$6;D5>$G$6));"overlap";TRUE;"available")
```

## B11

```text
=SWITCH(B10;"available";"Available: this interval does not overlap a booking.";"invalid_time";"Enter valid HH:MM clocks and a positive whole duration within this day; choose yes or no for blocked.";"past_time";"Unavailable: start must be later than the current time.";"too_long";"Unavailable: duration must not exceed 120 minutes.";"room_blocked";"Unavailable: this room is blocked.";"overlap";"Unavailable: this interval overlaps an existing booking.")
```
