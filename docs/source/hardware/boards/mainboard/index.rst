.. _board-mainboard:

Mainboard
#########

:Date: 2026-11-30
:Version: v3
:Author: Guilherme Nunes Trofino

Designed for 3kgs sumo robots in autonomous and radio-controlled modes using the `ESP32-S3 <https://docs.espressif.com/projects/esp-idf/en/latest/esp32s3/index.html>`_ microcontroller.

Files
=====

.. dropdown:: 3D
    :animate: fade-in-slide-down
    :icon: diamond

    .. raw:: html

        <div glb-viewer
             glb-file="../../../_static/models/mainboard.glb"
             style="width: 100%; height: 480px; border-radius: 6px; overflow: hidden; position: relative;">
        </div>

.. dropdown:: BOM
    :animate: fade-in-slide-down
    :icon: database

    .. csv-table::
        :file: ../../../../../kicad/projects/mainboard/exports/mainboard.csv
        :header-rows: 1

.. dropdown:: SCH
    :animate: fade-in-slide-down
    :icon: file

    .. pdf-include:: ../../../_static/pdf/mainboard.pdf


.. dropdown:: PCB
    :animate: fade-in-slide-down
    :icon: image

    .. grid:: 2
        :gutter: 1
        :margin: 0
        :padding: 0

        .. grid-item-card::  Bottom
            :shadow: none

            .. tab-set::

                .. tab-item:: Default

                    .. figure:: ../../../../../kicad/projects/mainboard/exports/images/mainboard_bottom.png
                        :scale: 90 %
                        :alt: PCB Default Bottom View
                        :align: center
                        :name: mainboard-pcb-view-bottom-default

                .. tab-item:: Isometric

                    .. figure:: ../../../../../kicad/projects/mainboard/exports/images/mainboard_bottom_isometric.png
                        :scale: 90 %
                        :alt: PCB Isometric Bottom View
                        :align: center
                        :name: mainboard-pcb-view-bottom-isometric

        .. grid-item-card::  Top
            :shadow: none

            .. tab-set::

                .. tab-item:: Default

                    .. figure:: ../../../../../kicad/projects/mainboard/exports/images/mainboard_top.png
                        :scale: 90 %
                        :alt: PCB Default Top View
                        :align: center
                        :name: mainboard-pcb-view-top-default

                .. tab-item:: Isometric

                    .. figure:: ../../../../../kicad/projects/mainboard/exports/images/mainboard_top_isometric.png
                        :scale: 90 %
                        :alt: PCB Isometric Top View
                        :align: center
                        :name: mainboard-pcb-view-top-isometric

Features
========

Communication
-------------

.. tab-set::

    .. tab-item:: I2C

        The SCK and SDA lines use the default ESP32-S3 pins described in the :ref:`pinout-mainboard` section and are available in the IMU connector.

    .. tab-item:: SPI

        The CSn, SCK, MISO and MOSI lines use the default ESP32-S3 pins described in the :ref:`pinout-mainboard` section and are available in the IMU connector.


Dimensions
----------

2 layer board with:

========== =========== ======
Coordinate Dimension   Name
========== =========== ======
x          ``50.0 mm`` length
y          ``70.0 mm`` width
z          ``21.5 mm`` height
========== =========== ======

Operating Voltages
------------------

There are 2 possible mutual excludent power sources for the project described below:

.. tab-set::

    .. tab-item:: ESC or USB

        The `AMS1117-3.3 <http://www.advanced-monolithic.com/pdf/ds1117.pdf>`_ is low drop-out linear voltage regulator used to convert 5V from the ESCs and USB connectors into 3V3.

        1. leave the ``U2`` **unsoldered**
        2. leave the ``D9`` LED and ``R3`` resistor **unpopulated**
        3. supply input voltage to the ``5V0`` pin via ESCs

        .. note::

            The USB connector has a reverse polarity protection with a `AO3401A <http://www.aosmd.com/pdfs/datasheet/AO3401A.pdf>`_ P-channel MOSFET, and a `BZT52B10 <https://diotec.com/tl_files/diotec/files/pdf/datasheets/bzt52b2v4.pdf>`_ zener diode to avoid damages from incorrect connections.

    .. tab-item:: External LiHV Battery

        The Mini 360 DC-DC buck converter is a switching regulator used to convert up to 6S LiHV battery voltages into 5V that is them converted to 3V3 by the low drop-out linear voltage regulator.

        1. leave the ``U2`` **soldered**
        2. leave the ``D9`` LED and ``R3`` resistor **populated**
        3. supply input voltage to the ``VIN`` pin via external power

        .. note::

            The Mini 360 DC-DC buck converter is only an alternative power source.

Peripherals
-----------

.. dropdown:: Addresable RGB LEDs
    :animate: fade-in-slide-down
    :icon: cpu

    Addressable RGB LEDs used to signal the firmware status. Each LED is connected in sequence from the previous.

    .. note::

        The `WS2812B <https://cdn-shop.adafruit.com/datasheets/WS2812B.pdf>`_ RGB LEDs are not rated for 3V3 operation but they work with both 3V3 power and signals. If necessary, change their voltage to the 5V rating.

.. dropdown:: Encoder
    :animate: fade-in-slide-down
    :icon: cpu

    External board available at the :ref:`board-encoder` page.

.. dropdown:: Failsafe
    :animate: fade-in-slide-down
    :icon: cpu

    External board available at the :ref:`board-failsafe` page.

.. dropdown:: IMU
    :animate: fade-in-slide-down
    :icon: cpu

    The `ICM-45686 <https://www.mouser.com/catalog/specsheets/TDK_DS_000577_ICM_45686.pdf>`_ is a high-performance dual interface 6-axis MEMS MotionTracking device that supports both I2C and SPI communication used to refine the robots control.

.. dropdown:: Multiplexer
    :animate: fade-in-slide-down
    :icon: cpu

    The `CD74HC4067M <https://www.ti.com/lit/ds/symlink/cd74hc4067.pdf>`_ is 16 channel multiplexer used to connect multiple sensor into a single ESP32-S3 ADC channel via firmware polling for:

    - 4 line sensors

    - 6 obstacle sensors

    .. note::

        External board available at the :ref:`board-line` page.

.. dropdown:: Radio Receiver
    :animate: fade-in-slide-down
    :icon: cpu

    The `RadioMaster R86V2 <https://radiomasterrc.com/products/r86-receiver>`_ receiver is a 6-channel 2.4 GHz radio receiver compatible with Frsky D8 / D16 and Futaba SFHSS protocols used to receive signals from a radio controller such as the `RadioMaster Pocket <https://radiomasterrc.com/collections/pocket-radio>`_.

Limitations
===========

With sensors connections passing by the multiplexer connecting, interruptions are not possible. Therefore, measures must use polling techniques to read sensor values.

.. _pinout-mainboard:

Pinout
======

All connections marked as 5V tolerant have a `BSS138 <https://www.onsemi.com/pub/Collateral/BSS138-D.PDF>`_ N-channel MOSFET configured as level shifter for bidirectional communication with the ESP32-S3.

.. list-table::
    :align: center
    :header-rows: 1

    * - GPIO Number
      - ESP32-S3 Pin
      - Connection Name
      - 5V Tolerant
    * - GPIO 00
      - 27
      - disconnected
      - 
    * - GPIO 01
      - 39
      - ``RC_CH1_3V3``
      - **yes**
    * - GPIO 02
      - 38
      - ``RC_CH2_3V3``
      - **yes**
    * - GPIO 03
      - 15
      - disconnected
      - 
    * - GPIO 04
      - 4
      - ``LRGB_DIN_3V3``
      - no
    * - GPIO 05
      - 5
      - ``ENC_L_B_3V3``
      - no
    * - GPIO 06
      - 6
      - ``ENC_L_A_3V3``
      - no
    * - GPIO 07
      - 7
      - ``MUX_COMM_3V3`` [1]_
      - **yes**
    * - GPIO 08
      - 12
      - ``I2C_SDA_3V3`` [2]_
      - no
    * - GPIO 09
      - 17
      - ``I2C_SCL_3V3`` [2]_
      - no
    * - GPIO 10
      - 18
      - ``SPI_CSn_3V3`` [3]_
      - no
    * - GPIO 11
      - 19
      - ``SPI_MOSI_3V3`` [3]_
      - no
    * - GPIO 12
      - 20
      - ``SPI_SCLK_3V3`` [3]_
      - no
    * - GPIO 13
      - 21
      - ``SPI_MISO_3V3`` [3]_
      - no
    * - GPIO 14
      - 22
      - ``MUX_SEL3_3V3``
      - no
    * - GPIO 15
      - 8
      - ``ESC_L_3V3``
      - no
    * - GPIO 16
      - 9
      - disconnected
      - 
    * - GPIO 17
      - 10
      - ``MUX_SEL0_3V3``
      - no
    * - GPIO 18
      - 11
      - ``MUX_SEL1_3V3``
      - no
    * - GPIO 19
      - 13
      - ``USB_D-_5V``
      - 
    * - GPIO 20
      - 14
      - ``USB_D+_5V``
      - 
    * - GPIO 21
      - 23
      - ``MUX_SEL2_3V3``
      - no
    * - GPIO 35
      - 28
      - ``ENC_R_A_3V3`` [4]_
      - no
    * - GPIO 36
      - 29
      - ``MS_RST_3V3`` [4]_
      - no
    * - GPIO 37
      - 30
      - ``MS_OUT_3V3`` [4]_
      - no
    * - GPIO 38
      - 31
      - ``IR_OUT_3V3``
      - no
    * - GPIO 39
      - 32
      - ``RC_CH6_3V3``
      - **yes**
    * - GPIO 40
      - 33
      - ``RC_CH5_3V3``
      - **yes**
    * - GPIO 41
      - 34
      - ``RC_CH4_3V3``
      - **yes**
    * - GPIO 42
      - 35
      - ``RC_CH3_3V3``
      - **yes**
    * - GPIO 45
      - 26
      - disconnected
      - 
    * - GPIO 46
      - 16
      - disconnected
      - 
    * - GPIO 47
      - 24
      - ``ESC_R_3V3``
      - no
    * - GPIO 48
      - 25
      - ``ENC_R_B_3V3``
      - no

.. [1] connection should be placed in the ADC1 unit to avoid conflicts with Bluetooth or Wi-Fi

.. [2] default I2C connection for minimal overhead

.. [3] default SPI connection for minimal overhead

.. [4] ESP32-S3 N16R0 have no PSRAM and therefore have no limitations for GPIOs 35 to 37
