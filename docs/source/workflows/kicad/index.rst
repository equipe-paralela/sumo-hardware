KiCAD
=====

.. dropdown:: Full Workflow
    :animate: fade-in-slide-down

    .. literalinclude:: ../../../../.github/workflows/kicad.yml
        :language: yaml
        :linenos:

What It Does
------------

This workflow ensures that every modified KiCAD project passes the **Electrical Rules Check (ERC)** for the schematics and the **Design Rules Check (DRC)** for the PCBs via the `kicad-cli <https://docs.kicad.org/master/en/cli/cli.html>`_ before running the ``equipe-paralela.kicad_jobset`` and exporting the following files:

- SCH BOM as CSV
- SCH as PDF
- PCB as GLB
- PCB as STEP
- PCB from the top perspective as PNG
- PCB from the top perspective isometric as PNG
- PCB from the bottom perspective as PNG
- PCB from the bottom perspective isometric as PNG
- PCB gerbers files as ZIP

.. note::

    When either the ``.github/workflows/kicad.yml`` workflow, the ``equipe-paralela.kicad_jobset`` file, or any of the ``kicad/library/`` files are modified, all projects will be selected for exporting. Otherwise, **only the modified projects** are selected.

Those files will be then added to the repository via the `git-auto-commit-action <https://github.com/stefanzweifel/git-auto-commit-action>`_ with the following message:

.. code-block:: bash

    chore(ci): update generated KiCAD files [skip ci]

The ``[skip ci]`` flag tells GitHub to skip most Continuous Integrations workflows avoiding an endless loop of GitHub Actions triggers.

.. tip::

    If either of the **ERC** or the **DRC** fail, their reports will be available in the workflow summary explaining what went wrong according to the project file rules.

.. tip::

    Running the `KiCAD Jobset <https://docs.kicad.org/master/en/kicad/kicad.html#jobsets>`_ for a ``project`` locally can be done with following command:

    .. code-block:: bash

        cd kicad/projects/project
        kicad-cli jobset run --file "../equipe-paralela.kicad_jobset" --stop-on-error "project.kicad_pro"

When It Does
------------

.. literalinclude:: ../../../../.github/workflows/kicad.yml
    :language: yaml
    :start-after: name: KiCAD
    :end-before: jobs:

This workflow runs whenever a pull request to the main branch of the repository affects either the ``kicad.yml`` workflow file or any file the ``kicad/`` folder.

.. note::

    File paths that trigger all projects exporting are defined in the ``GLOBAL_FILES`` variable using `POSIX ERE <https://en.wikibooks.org/wiki/Regular_Expressions/POSIX-Extended_Regular_Expressions>`_ syntax:

    .. literalinclude:: ../../../../.github/workflows/kicad.yml
        :language: yaml
        :start-after: fetch-depth: 0
        :end-before: PROJECTS_NAMES=


How to... Add Projects
-----------------------

.. literalinclude:: ../../../../.github/workflows/kicad.yml
    :language: yaml
    :start-after: fetch-depth: 0
    :end-before: base_sha=

Whenever a new project is added to the repository ``kicad/projects/`` folder it **must** be included in the ``PROJECTS_NAMES`` variable to ensure it will be verified.
