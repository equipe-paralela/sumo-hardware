.. _board-line:

Line
####

:Date: 2026-08-11
:Version: v1
:Author: Guilherme Nunes Trofino

Designed to precisely detects white edge lines on a black arena using the `QRE1113 <https://www.onsemi.com/pdf/datasheet/qre1113-d.pdf>`_ miniature reflective object sensor with a reduced form factor.

Files
=====

.. dropdown:: 3D
    :animate: fade-in-slide-down
    :icon: diamond

    .. raw:: html

        <div glb-viewer
             glb-file="../../../_static/models/line.glb"
             style="width: 100%; height: 480px; border-radius: 6px; overflow: hidden; position: relative;">
        </div>

.. dropdown:: BOM
    :animate: fade-in-slide-down
    :icon: database

    .. csv-table::
        :file: ../../../../../kicad/projects/line/exports/line.csv
        :header-rows: 1

.. dropdown:: SCH
    :animate: fade-in-slide-down
    :icon: file

    .. pdf-include:: ../../../_static/pdf/line.pdf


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

                    .. figure:: ../../../../../kicad/projects/line/exports/images/line_bottom.png
                        :scale: 90 %
                        :alt: PCB Default Bottom View
                        :align: center
                        :name: line-pcb-view-bottom-default

                .. tab-item:: Isometric

                    .. figure:: ../../../../../kicad/projects/line/exports/images/line_bottom_isometric.png
                        :scale: 90 %
                        :alt: PCB Isometric Bottom View
                        :align: center
                        :name: line-pcb-view-bottom-isometric

        .. grid-item-card::  Top
            :shadow: none

            .. tab-set::

                .. tab-item:: Default

                    .. figure:: ../../../../../kicad/projects/line/exports/images/line_top.png
                        :scale: 90 %
                        :alt: PCB Default Top View
                        :align: center
                        :name: line-pcb-view-top-default

                .. tab-item:: Isometric

                    .. figure:: ../../../../../kicad/projects/line/exports/images/line_top_isometric.png
                        :scale: 90 %
                        :alt: PCB Isometric Top View
                        :align: center
                        :name: line-pcb-view-top-isometric

Features
========

Communication
-------------

.. tab-set::

    .. tab-item:: Analogic

        Without any external capacitors between ``VCC`` and transistor collector it behaves **digitally**.

Dimensions
----------

2 layer board with:

========== =========== ======
Coordinate Dimension   Name
========== =========== ======
x          ``07.5 mm`` length
y          ``14.0 mm`` width
z          ``04.0 mm`` height
========== =========== ======

Operating Voltages
------------------

.. tab-set::

    .. tab-item:: 5V

        1. supply input voltage to the ``VDD`` pin

Limitations
===========

**No Physical Connectors** headers are omitted due to board size constraints.
