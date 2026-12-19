# Build cycle wey go make watering work better

## Instructions

Dis lesson show how to control relay with sensor data, and how dat relay fit control pump for irrigation system. For one defined area of soil, if pump run for fixed time, e suppose always get the same effect on how wet the soil be. Dis mean say you fit estimate how many seconds of irrigation go match one particular drop for soil moisture reading. Use dis data build irrigation system wey you fit control better.

For dis assignment, you go calculate how long pump suppose run for one particular increase for soil moisture.

> ⚠️ If you dey use virtual IoT hardware, you fit go through dis process, but simulate the results by manually increasing the soil moisture reading by one fixed amount for every second wey relay dey on.

1. Start with dry soil. Measure how wet the soil be.

1. Add one fixed amount of water, either by running pump for 1 second or by pouring in one fixed amount.

    > Pump suppose always run at one steady rate, so e suppose supply the same amount of water for every second wey e run.

1. Wait make the soil moisture level stabilize, then take reading.

1. Repeat dis plenty times and make table of the results. Example of dis table dey below.

    | Total pump time | Soil moisture | Decrease |
    | --- | --: | -: |
    | Dry | 643 |  0 |
    | 1s  | 621 | 22 |
    | 2s  | 601 | 20 |
    | 3s  | 579 | 22 |
    | 4s  | 560 | 19 |
    | 5s  | 539 | 21 |
    | 6s  | 521 | 18 |

1. Work out the average increase for soil moisture for every second of water. For the example above, every second of water reduce the reading by average of 20.3.

1. Use dis data make your server code work better, by running the pump for the time wey e need to make soil moisture reach the level wey you need.

## Rubric

| Criteria | Excellent | Good enough | Needs improvement |
| -------- | --------- | -------- | ----------------- |
| Collect soil moisture data | Fit collect plenty readings after adding fixed amounts of water | Fit collect some readings with fixed amounts of water | Fit collect only one or two readings, or e no fit use fixed amounts of water |
| Calibrate the server code | Fit calculate the average decrease for soil moisture reading and update the server code to use am | Fit calculate the average decrease, but no fit update the server code; or no fit calculate the average correctly, but use the value to update the server code correctly | No fit calculate the average or update the server code |

---

<!-- CO-OP TRANSLATOR DISCLAIMER START -->
**Disclaimer**:
Dis document don translate wit AI translation service [Co-op Translator](https://github.com/Azure/co-op-translator). Even tho we dey try make am correct, abeg make you know say automated translation fit get errors or mistakes. Di original document for dia own language na im be di correct source. For important info, make person wey sabi human translation do am. We no go responsible for any misunderstanding or wrong understanding wey fit happen because of dis translation.
<!-- CO-OP TRANSLATOR DISCLAIMER END -->