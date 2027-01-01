.. _board-encoder:

Encoder
#######

:Date: 2026-08-11
:Version: v1
:Author: Guilherme Nunes Trofino

Designed to precisely measure motor rotation using the `AS5147U <https://www.mouser.com/datasheet/3/5912/1/AS5147U_AS5247U_DS000639_4_00.pdf>`_ high-resolution redundant rotary magnetic position sensor for fast absolute angle measurement over a full
360-degree range with a reduced form factor.

Files
=====

.. dropdown:: 3D
    :animate: fade-in-slide-down
    :icon: diamond

    .. raw:: html

        <div glb-viewer
             glb-file="../../../_static/models/encoder.glb"
             style="width: 100%; height: 480px; border-radius: 6px; overflow: hidden; position: relative;">
        </div>

.. dropdown:: BOM
    :animate: fade-in-slide-down
    :icon: database

    .. csv-table::
        :file: ../../../../../kicad/projects/encoder/exports/encoder.csv
        :header-rows: 1

.. dropdown:: SCH
    :animate: fade-in-slide-down
    :icon: file

    .. pdf-include:: ../../../_static/pdf/encoder.pdf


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

                    .. figure:: ../../../../../kicad/projects/encoder/exports/images/encoder_bottom.png
                        :scale: 90 %
                        :alt: PCB Default Bottom View
                        :align: center
                        :name: encoder-pcb-view-bottom-default

                .. tab-item:: Isometric

                    .. figure:: ../../../../../kicad/projects/encoder/exports/images/encoder_bottom_isometric.png
                        :scale: 90 %
                        :alt: PCB Isometric Bottom View
                        :align: center
                        :name: encoder-pcb-view-bottom-isometric

        .. grid-item-card::  Top
            :shadow: none

            .. tab-set::

                .. tab-item:: Default

                    .. figure:: ../../../../../kicad/projects/encoder/exports/images/encoder_top.png
                        :scale: 90 %
                        :alt: PCB Default Top View
                        :align: center
                        :name: encoder-pcb-view-top-default

                .. tab-item:: Isometric

                    .. figure:: ../../../../../kicad/projects/encoder/exports/images/encoder_top_isometric.png
                        :scale: 90 %
                        :alt: PCB Isometric Top View
                        :align: center
                        :name: encoder-pcb-view-top-isometric

Features
========

Communication
-------------

.. tab-set::

    .. tab-item:: SPI

        All resistors must remain **unpopulated** while programming over SPI.

    .. tab-item:: PWM

        All resistors must remain **populated** while reading over PWM.

Dimensions
----------

2 layer board with:

========== =========== ======
Coordinate Dimension   Name
========== =========== ======
x          ``20.0 mm`` length
y          ``25.0 mm`` width
z          ``03.1 mm`` height
========== =========== ======

Operating Voltages
------------------

.. tab-set::

    .. tab-item:: 3V3

        1. supply input voltage to the ``3V3`` pin
        2. leave the bottom jumper **soldered**
        3. leava the ``C1`` capacitor **unpopulated**

    .. tab-item:: 5V

        1. supply input voltage to the ``VDD`` pin
        2. leave the bottom jumper **unsoldered**
        3. leave the ``C1`` capacitor **populated**

Limitations
===========

**No Physical Connectors** headers are omitted due to board size constraints.
