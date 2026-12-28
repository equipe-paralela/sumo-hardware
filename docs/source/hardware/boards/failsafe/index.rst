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



Limitations
===========

lorem ipsum.
