Mainboard
#########

:Version: v2
:Author: Guilherme Nunes Trofino

Designed for both autonomous and radio-controlled competitive robotics sumo categories using the `ESP32-S3 <https://docs.espressif.com/projects/esp-idf/en/latest/esp32s3/index.html>`_ microcontroller with closed-loop motor control using independent encoders and up to 16 sensors via an onboard `CD74HC4067M <https://www.ti.com/lit/ds/symlink/cd74hc4067.pdf>`_ multiplexer.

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

        Pull-up resistors on the bottom with the SCK and SDA pins.

    .. tab-item:: SPI

        SCK, MISO and MOSI pins on the center connector of the board.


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

.. tab-set::

    .. tab-item:: 4.2V to 25.2V

        1. leave the ``U1`` **soldered**
        2. leave the ``D1`` LED and ``R18`` resistor **populated**
        3. supply input voltage to the ``VIN`` pin via external power

    .. tab-item:: 5V

        1. leave the ``U1`` **unsoldered**
        2. leave the ``D1`` LED and ``R18`` resistor **unpopulated**
        3. supply input voltage to the ``5V0`` pin via ESCs

Limitations
===========

Resistive voltage dividers used only allow **unidirectional communication** on most inputs pins due to the ESP32-S3 3V3 operating voltage.
