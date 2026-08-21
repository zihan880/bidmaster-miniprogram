# -*- mode: python ; coding: utf-8 -*-
import os
block_cipher = None
a = Analysis(
    ['launcher.py'],
    pathex=[],
    binaries=[],
    datas=[
        ('static', 'static'),
        ('app', 'app'),
        ('requirements.txt', '.'),
        ('.env.example', '.'),
    ],
    hiddenimports=[
        'uvicorn.logging', 'uvicorn.loops', 'uvicorn.loops.auto',
        'uvicorn.protocols', 'uvicorn.protocols.http',
        'uvicorn.protocols.http.auto', 'uvicorn.protocols.websockets',
        'uvicorn.protocols.websockets.auto', 'uvicorn.lifespan',
        'uvicorn.lifespan.on', 'app.main', 'app.api.v1.router',
        'app.ai.bid_writer', 'app.ai.agnes_client', 'app.ai.glm25_client',
        'app.ai.fallback_client', 'app.ai.image_generator',
        'app.ai.chart_generator', 'app.export.docx_builder',
        'app.parser.extractor',
    ],
    hookspath=[], hooksconfig={}, runtime_hooks=[], excludes=[],
    win_no_prefer_redirects=False, win_private_assemblies=False,
    cipher=block_cipher, noarchive=False,
)
pyz = PYZ(a.pure, a.zipped_data, cipher=block_cipher)
exe = EXE(
    pyz, a.scripts, a.binaries, a.zipfiles, a.datas, [],
    name='BidMaster', debug=False, bootloader_ignore_signals=False,
    strip=False, upx=True, upx_exclude=[], runtime_tmpdir=None,
    console=True, disable_windowed_traceback=False, target_arch=None,
    codesign_identity=None, entitlements_file=None,
    icon='static/icons/icon-512.png',
)
