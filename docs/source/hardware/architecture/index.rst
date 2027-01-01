Architecture
============

The hardware design architecture is described with `Mermaid <https://mermaid.js.org/intro/>`_ as follows:

.. mermaid::
    :align: center
    :caption: Hardware Architecture
    :zoom:

    ---
    config:
        theme: neutral
        flowchart:
            curve: basis
    ---
    flowchart LR
        %% style
        classDef component_3V3 fill:#ffffff, stroke:#00aa00, stroke-width:2px, color:#000
        classDef component_5V0 fill:#ffffff, stroke:#ffaa00, stroke-width:2px, color:#000
        classDef component_VBT fill:#ffffff, stroke:#aa0000, stroke-width:2px, color:#000

        style FAILSAFE      fill:#fff, stroke:#000, stroke-width:1.25px
        style IMU           fill:#fff, stroke:#000, stroke-width:1.25px
        style LEDS          fill:#fff, stroke:#000, stroke-width:1.25px
        style MAINBOARD     fill:#fff, stroke:#000, stroke-width:1.25px
        style MUX           fill:#fff, stroke:#000, stroke-width:1.25px
        style POWER         fill:#fff, stroke:#000, stroke-width:1.25px
        style RCC           fill:#fff, stroke:#000, stroke-width:1.25px
        style L_MOTOR       fill:#fff, stroke:#000, stroke-width:1.25px
        style R_MOTOR       fill:#fff, stroke:#000, stroke-width:1.25px
        style SENSORS       fill:#fff, stroke:#000, stroke-width:1.25px

        linkStyle default stroke:#000000, color:#000000, stroke-width:1px;

        %% nodes
        subgraph MAINBOARD ["mainboard"]
            ESP("ESP32-S3"):::component_3V3

            subgraph IMU ["inertial measurement unit"]
                ICM45686("ICM-45686"):::component_3V3
                HEADER("header"):::component_3V3

                HEADER <==>|"3V3"| ICM45686
            end

            subgraph LEDS ["RGB LEDs"]
                WS2812B1("WS2812B"):::component_3V3
            end

            subgraph MUX ["multiplexer"]
                CD74HC("CD74HC4067M"):::component_5V0
                BSS1381("BSS138"):::component_3V3

                CD74HC <==>|"5V"| BSS1381
            end

            subgraph POWER ["power"]
                MINI360("MINI360"):::component_5V0
                AMS1117("AMS1117-3"):::component_3V3
                USB("USB-C"):::component_5V0

                MINI360 ==>|"5V"| AMS1117
                USB ==>|"5V"| AMS1117
            end

            subgraph RCC ["radio receiver"]
                RM86V2("RadioMaster R86V2"):::component_5V0
                BSS1382("BSS138"):::component_3V3

                RM86V2 ==>|"6x PWM"| BSS1382
            end

            ICM45686 <-->|"4x SPI or 2x I2C"| ESP
            BSS1381 <--> ESP
            BSS1382 --> ESP
            AMS1117 ==>|"3V3"| ESP
            USB --->|"2x DATA"| ESP
            ESP -->|"1x RTM"| WS2812B1
        end

        PWR("external power source"):::component_VBT
        PWR ==>|"30V"| MINI360

        subgraph FAILSAFE ["failsafe"]
            MS("MicroStart"):::component_3V3
            IR("VS1838B"):::component_3V3
            WS2812B2("WS2812B"):::component_3V3

            MS <---->|"2x GPIO"| ESP
            IR ---->|"1x GPIO" | ESP
            WS2812B1 -->|"1x RTM"| WS2812B2
        end

        subgraph L_MOTOR ["L motor"]
            ENC_L("encoder"):::component_3V3
            ESC_L("ESC"):::component_5V0

            ENC_L ---->|"2x A/B"| ESP
            ESP   --->  |"1x PWM"| ESC_L
        end

        subgraph R_MOTOR ["R motor"]
            ENC_R("encoder"):::component_3V3
            ESC_R("ESC"):::component_5V0

            ENC_R ---->|"2x A/B"| ESP
            ESP   --->  |"1x PWM"| ESC_R
        end

        subgraph SENSORS ["sensors"]
            ODS("6x JS200XF"):::component_5V0
            QRE("4x QRE1113"):::component_5V0

            ODS -->|"6x IO"| CD74HC
            QRE -->|"4x IO"| CD74HC
        end

        linkStyle 1,2,3,4,9,19,20                   stroke:#ffaa00, color:#000000, stroke-width:4px;
        linkStyle 0,5,6,7,8,10,12,13,14,15,16,17,18 stroke:#00aa00, color:#000000, stroke-width:4px;
        linkStyle 11                                stroke:#aa0000, color:#000000, stroke-width:4px;

.. note::

    Only the main connections are described, check the board pages for details.

The inputs are in the left and the outputs are in the right, meaning that information goes from the sensors, is processed by the ESP32-S3, and then the actuators are controlled. Each block represents a physical structure in the project, either a mechanical part or PCB board.

In the next pages each PCB board will be explained in details. In the diagram, each color represent an operating voltage:

.. raw:: html

    <ul>
        <li><span style="color:#aa0000"><b>red</b></span>: up to 30V from an external power source</li>
        <li><span style="color:#ffaa00"><b>yellow</b></span>: 5V from either the ESCs, the USB-C or the MINI360 regulator</li>
        <li><span style="color:#00aa00"><b>green</b></span>: 3V3 from the AMS1117-3 regulator</li>
    </ul>

Most devices receive the expected nominal voltage with the exceptions being the data lines from the USD to the ESP that connect 5V directly to the ESP 3V3, and the PWM lines from the ESP to the ESCs that connect 3V3 directly to the ESCs 5V.
