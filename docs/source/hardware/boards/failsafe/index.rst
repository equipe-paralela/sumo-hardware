.. _board-failsafe:

Failsafe
########

:Date: 2026-12-12
:Version: v1
:Author: Guilherme Nunes Trofino

These project is designed to receive the infrared signals from both a VS1838B receiver and a JSumo MicroStart and act as a failsafe trigger for the autonomous 3kgs sumo robots mode.

Files
=====

.. dropdown:: 3D
    :animate: fade-in-slide-down
    :icon: diamond

    .. raw:: html

        <div glb-viewer
             glb-file="../../../_static/models/failsafe.glb"
             style="width: 100%; height: 480px; border-radius: 6px; overflow: hidden; position: relative;">
        </div>

.. dropdown:: BOM
    :animate: fade-in-slide-down
    :icon: database

    .. csv-table::
        :file: ../../../../../kicad/projects/failsafe/exports/failsafe.csv
        :header-rows: 1

.. dropdown:: SCH
    :animate: fade-in-slide-down
    :icon: file

    .. pdf-include:: ../../../_static/pdf/failsafe.pdf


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

                    .. figure:: ../../../../../kicad/projects/failsafe/exports/images/failsafe_bottom.png
                        :scale: 90 %
                        :alt: PCB Default Bottom View
                        :align: center
                        :name: failsafe-pcb-view-bottom-default

                .. tab-item:: Isometric

                    .. figure:: ../../../../../kicad/projects/failsafe/exports/images/failsafe_bottom_isometric.png
                        :scale: 90 %
                        :alt: PCB Isometric Bottom View
                        :align: center
                        :name: failsafe-pcb-view-bottom-isometric

        .. grid-item-card::  Top
            :shadow: none

            .. tab-set::

                .. tab-item:: Default

                    .. figure:: ../../../../../kicad/projects/failsafe/exports/images/failsafe_top.png
                        :scale: 90 %
                        :alt: PCB Default Top View
                        :align: center
                        :name: failsafe-pcb-view-top-default

                .. tab-item:: Isometric

                    .. figure:: ../../../../../kicad/projects/failsafe/exports/images/failsafe_top_isometric.png
                        :scale: 90 %
                        :alt: PCB Isometric Top View
                        :align: center
                        :name: failsafe-pcb-view-top-isometric

Features
========

Communication
-------------

.. tab-set::

    .. tab-item:: GPIO

        All pins described in the :ref:`pinout-failsafe` section are GPIO only, no communication protocol is available.

Dimensions
----------

2 layer board with:

========== =========== ======
Coordinate Dimension   Name
========== =========== ======
x          ``70.0 mm`` length
y          ``12.5 mm`` width
z          ``18.0 mm`` height
========== =========== ======

Operating Voltages
------------------

There is only 1 possible power sources for the project described below:

.. tab-set::

    .. tab-item:: 3V3

        There is no voltage regulators in the board, the 3V3 voltage must be provided externally.

        .. note::

            The 3V3 connection has a reverse polarity protection with a `AO3401A <http://www.aosmd.com/pdfs/datasheet/AO3401A.pdf>`_ P-channel MOSFET, and a `BZT52B10 <https://diotec.com/tl_files/diotec/files/pdf/datasheets/bzt52b2v4.pdf>`_ zener diode to avoid damages from incorrect connections.

Peripherals
-----------

.. dropdown:: Addressable RGB LEDs
    :animate: fade-in-slide-down
    :icon: cpu

    Addressable RGB LEDs used to signal the firmware status. Each LED is connected in sequence from the previous.

    .. note::

        The `WS2812B <https://cdn-shop.adafruit.com/datasheets/WS2812B.pdf>`_ RGB LEDs are not rated for 3V3 operation but they work with both 3V3 power and signals. If necessary, change their voltage to the 5V rating.

.. dropdown:: Infrared Receiver, VS1838B
    :animate: fade-in-slide-down
    :icon: cpu

    The `VS1838B <https://www.sivago.com.cn/upload/pdf/2022/VS1838B.pdf>`_ is an active low 38 kHz infrared receiver module capable of receiving the `Sony SIRC protocol <https://www.sbprojects.net/knowledge/ir/sirc.php>`_ raw signals.

    .. note::

        Decoding the received signals is responsability of the host via firware.

.. dropdown:: Infrared Receiver, MicroStart
    :animate: fade-in-slide-down
    :icon: cpu

    The `MicroStart <https://www.jsumo.com/microstart-sumo-minisumo-robot-start-module>`_ is a decoder for the `Sony SIRC protocol <https://www.sbprojects.net/knowledge/ir/sirc.php>`_ capable of decoding and converting raw signals into an high or low pulse according to the following state table:

    .. list-table::
        :align: center
        :header-rows: 1

        * - Decoded Command
          - Previous State
          - Current State
          - ``MS_OUT_3V3``
        * -
          - ``WAITING``
          - ``WAITING``
          - 0V, low
        * - button 1
          - ``WAITING``
          - ``READY``
          - 0V, low
        * - button 2
          - ``READY``
          - ``START``
          - 3V3, high
        * - button 3
          - ``START``
          - ``STOP``
          - 0V, low
        * -
          - ``STOP``
          - ``STOP``
          - 0V, low

    The MicroStart starts at a ``WAITING`` state and transitions sequentially as follows: ``WAITING``, ``READY``, ``START``, and ``STOP``.

    .. note::
        When in the ``STOP`` state, a full power reset is required to return to the ``WAITING`` state.


Limitations
===========

With no voltage regulators in the board, the only operating voltage accepted is 3V3.

.. _pinout-failsafe:

Pinout
======

.. list-table::
    :align: center
    :header-rows: 1

    * - Connector Number
      - Connection Name
      - Connection Description
      - 5V Tolerant
    * - 1
      - ``GND``
      - Power connection to ground
      - 
    * - 2
      - ``3V3``
      - Power connection to 3V3
      - 
    * - 3
      - ``IR_OUT_3V3``
      - Infrared receiver VS1838B raw signal
      - no
    * - 4
      - ``MS_OUT_3V3``
      - Infrared receiver MicroStart decoded signal
      - no
    * - 5
      - ``MS_NRST_3V3``
      - Infrared receiver MicroStart reset signal.
      - no
    * - 6
      - ``LRGB_DIN_3V3``
      - Addressable RGB LEDs data input.
      - no
