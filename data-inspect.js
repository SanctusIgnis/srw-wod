/* =============================================================================
 * SRW WoD — MÓDULO DE INSPECCIÓN TÁCTICA DE ARMAMENTO Y REGISTRO DE MODELOS 3D
 * Contiene:
 *   1. WEAPON_HOTSPOTS: Coordenadas exactas (x%, y%) sobre el arte Real-Scale 1:1
 *      y fichas técnicas/lore de cada componente o arma del mecha.
 *   2. MODELS_3D_DB: Registro preparado para modelos locales (.glb en assets/models/)
 *      y futuros embeds 3D de Sketchfab (Fase 2).
 * ============================================================================= */
(function (root) {
  'use strict';
  root.SRW_WOD = root.SRW_WOD || {};

  // Registro verificado de modelos 3D (Fase 1: .glb locales | Fase 2: Sketchfab 3D API v3)
  var SF_MODELS = {
    dygenguar: { sketchfabId: '3fe0a222d0d54829871a301071655458', title: 'DGG-XAM1 Dygenguar', author: 'ryosenka', url: 'https://sketchfab.com/3d-models/3fe0a222d0d54829871a301071655458' },
    rx78: { sketchfabId: '6ebacb522dfa4fa7be4d1115f80562a6', title: 'RX-78-2 Gundam', author: 'Li xiang', url: 'https://sketchfab.com/3d-models/6ebacb522dfa4fa7be4d1115f80562a6' },
    zeta: { sketchfabId: 'c79a648bdd1b4ccfbf11f2dc5f836a66', title: 'MSZ-006 Zeta Gundam', author: 'cosmos28', url: 'https://sketchfab.com/3d-models/c79a648bdd1b4ccfbf11f2dc5f836a66' },
    zz: { sketchfabId: 'eb4776fc1f3f45a19b19e3d31400bdff', title: 'MSZ-010 ZZ Gundam', author: 'Tigerar1', url: 'https://sketchfab.com/3d-models/eb4776fc1f3f45a19b19e3d31400bdff' },
    nu: { sketchfabId: '85c329a2565043c58999afd43506c9a9', title: 'RX-93 Nu Gundam', author: 'Ryanwill679 / TrashCG', url: 'https://sketchfab.com/3d-models/85c329a2565043c58999afd43506c9a9' },
    f91: { sketchfabId: '76de079c2d5e4c569884df89e6af63d1', title: 'F91 Gundam', author: 'JUSTGAME', url: 'https://sketchfab.com/3d-models/76de079c2d5e4c569884df89e6af63d1' },
    sazabi: { sketchfabId: '0a36cb869d0e42c28af1a70378adecb1', title: 'MSN-04 Sazabi', author: 'Geug', url: 'https://sketchfab.com/3d-models/0a36cb869d0e42c28af1a70378adecb1' },
    zeong: { sketchfabId: '7573a28d58284cb29d524186e9042a57', title: 'MSN-02 Zeong', author: 'One Year War Mod', url: 'https://sketchfab.com/3d-models/7573a28d58284cb29d524186e9042a57' },
    psyco: { sketchfabId: 'bb79f5a8c4264027825162d01f820776', title: 'MRX-009 Psyco Gundam', author: 'krit yamsaso', url: 'https://sketchfab.com/3d-models/bb79f5a8c4264027825162d01f820776' },
    whitebase: { sketchfabId: 'e85c9b83c1a846f9bbac5a3093221fa3', title: 'SCV-70 White Base (Weapons)', author: 'Adrian3D', url: 'https://sketchfab.com/3d-models/e85c9b83c1a846f9bbac5a3093221fa3' },
    gp03: { sketchfabId: '24c70937b7df40efb20ab2238ea23453', title: 'RX-78 GP03D Gundam Dendrobium', author: 'One Year War Mod', url: 'https://sketchfab.com/3d-models/24c70937b7df40efb20ab2238ea23453' },
    mazinger: { sketchfabId: '6f6c2cb0ff5343c6b378098185d09806', title: 'Mazinger Z', author: 'DrewsDigitalDesigns', url: 'https://sketchfab.com/3d-models/6f6c2cb0ff5343c6b378098185d09806' },
    greatmazinger: { sketchfabId: '44521ba5d6504bbc8f1b308257af0b60', title: 'Great Mazinger', author: 'Facundo Vieyra', url: 'https://sketchfab.com/3d-models/44521ba5d6504bbc8f1b308257af0b60' },
    getter1: { sketchfabId: 'c3d1743a99d54f9aa884c7550ad202c4', title: 'ES Getter Robo 1', author: 'Fat D', url: 'https://sketchfab.com/3d-models/c3d1743a99d54f9aa884c7550ad202c4' },
    godgundam: { sketchfabId: '4ace06209e3a4517ae60e34f6e0c01ff', title: 'GF13-017NJII God Gundam', author: 'JUSTGAME', url: 'https://sketchfab.com/3d-models/4ace06209e3a4517ae60e34f6e0c01ff' },
    wingzero: { sketchfabId: 'd710178ffdba4013b237a12ae171e0ae', title: 'XXXG-00W0 Wing Gundam Zero (TV)', author: 'Tigerar1', url: 'https://sketchfab.com/3d-models/d710178ffdba4013b237a12ae171e0ae' },
    deathscythe: { sketchfabId: 'edf2e7d90bd04bf4868010c17382c9ed', title: 'XXXG-01D2 Gundam Deathscythe Hell (TV)', author: 'Tigerar1', url: 'https://sketchfab.com/3d-models/edf2e7d90bd04bf4868010c17382c9ed' },
    grendizer: { sketchfabId: '0143eac304614f93b7c454fcfd32bc7d', title: 'UFO Robo Grendizer (Goldorak)', author: 'Pikoandniki', url: 'https://sketchfab.com/3d-models/0143eac304614f93b7c454fcfd32bc7d' },
    voltesv: { sketchfabId: '24e388e4eae2450698d498c6286299cc', title: 'Super Electromagnetic Machine Voltes V', author: 'Sketchfab 3D Archive', url: 'https://sketchfab.com/3d-models/24e388e4eae2450698d498c6286299cc' },
    dunbine: { sketchfabId: 'ede18bb4ed12405fbcbf96c74aef2247', title: 'Aura Battler Dunbine', author: 'Galax27', url: 'https://sketchfab.com/3d-models/ede18bb4ed12405fbcbf96c74aef2247' },
    eva01: { sketchfabId: '2e0c150a4d864e838d1bed40b173ff8b', title: 'Neon Genesis Evangelion Unit 01', author: 'lucaspitaperex', url: 'https://sketchfab.com/3d-models/2e0c150a4d864e838d1bed40b173ff8b' },
    eva02: { sketchfabId: 'd094f206ef514f499079b1ae9c08d8bf', title: 'Evangelion Unit-02', author: 'SpatialNeglect', url: 'https://sketchfab.com/3d-models/d094f206ef514f499079b1ae9c08d8bf' },
    wingzeroew: { sketchfabId: '74c6504e1cb74bc0b764d890a079e03d', title: 'EW Wing Gundam Zero Custom', author: 'FCGplace', url: 'https://sketchfab.com/3d-models/74c6504e1cb74bc0b764d890a079e03d' },
    vf1s: { sketchfabId: 'c799c75608f84169819881415079a32', title: 'VF-1 Valkyrie', author: 'UTF2005', url: 'https://sketchfab.com/3d-models/c799c75608f84169819881415079a32' },
    hinu: { sketchfabId: '10b65578958d4abdbb0e59b7badf05a3', title: 'RX-93-2 Hi-Nu Gundam', author: 'JUSTGAME', url: 'https://sketchfab.com/3d-models/10b65578958d4abdbb0e59b7badf05a3' },
    gundamdx: { sketchfabId: '3a211ec2ae67484bb29a1e8e9b9811ae', title: 'GX-9901-DX Gundam Double-X', author: 'Tigerar1', url: 'https://sketchfab.com/3d-models/3a211ec2ae67484bb29a1e8e9b9811ae' },
    gunbuster: { sketchfabId: 'af62276d1eb2437ebf10be52f025de15', title: 'Gunbuster (RX-7)', author: 'UTF2005', url: 'https://sketchfab.com/3d-models/af62276d1eb2437ebf10be52f025de15' },
    freedom: { sketchfabId: '02042775eda240c09d8a39ecc989ad29', title: 'ZGMF-X10A Freedom Gundam', author: 'cosmos28', url: 'https://sketchfab.com/3d-models/02042775eda240c09d8a39ecc989ad29' },
    justice: { sketchfabId: '764f572a4f3b48e6ac7a0d49a6d9b4e8', title: 'ZGMF-X09A Justice Gundam', author: 'みそ太郎', url: 'https://sketchfab.com/3d-models/764f572a4f3b48e6ac7a0d49a6d9b4e8' },
    v2gundam: { sketchfabId: '4afce70d7bc645d0992d4739bd055ef6', title: 'LM314V21 Victory 2 Gundam', author: 'DrewsDigitalDesigns', url: 'https://sketchfab.com/3d-models/4afce70d7bc645d0992d4739bd055ef6' },
    arbalest: { sketchfabId: '8abae55d362a409c877699aba2154b30', title: 'ARX-7 Arbalest', author: 'thezoneend', url: 'https://sketchfab.com/3d-models/8abae55d362a409c877699aba2154b30' },
    tekkaman: { sketchfabId: 'be19b3e503154229b50291d1dd87a39c', title: 'Tekkaman Blade', author: 'UTF2005', url: 'https://sketchfab.com/3d-models/be19b3e503154229b50291d1dd87a39c' },
    strikefreedom: { sketchfabId: 'b480398fadb747d282081b2176794a4b', title: 'ZGMF-X20A Strike Freedom Gundam', author: 'Sketchfab 3D Archive', url: 'https://sketchfab.com/3d-models/b480398fadb747d282081b2176794a4b' },
    crossbone: { sketchfabId: '08c79b16271c4fc59785f47822a09f66', title: 'XM-X1 Crossbone Gundam X1', author: 'Sketchfab 3D Archive', url: 'https://sketchfab.com/3d-models/08c79b16271c4fc59785f47822a09f66' },
    gaogaigar: { sketchfabId: '971024130190449fa8260e2bc55dd8f5', title: 'King of Braves GaoGaiGar', author: 'Sketchfab 3D Archive', url: 'https://sketchfab.com/3d-models/971024130190449fa8260e2bc55dd8f5' },
    temjin: { sketchfabId: 'bd5f0bb7e26c4f8496be2c59d682e446', title: 'MBV-747-J Temjin (Virtual-On)', author: 'Sketchfab 3D Archive', url: 'https://sketchfab.com/3d-models/bd5f0bb7e26c4f8496be2c59d682e446' },
    nirvash: { sketchfabId: 'c11fdeb52d7b439eb3d2dbe50e9e1410', title: 'Nirvash typeZERO (Eureka Seven)', author: 'Sketchfab 3D Archive', url: 'https://sketchfab.com/3d-models/c11fdeb52d7b439eb3d2dbe50e9e1410' },
    astrayred: { sketchfabId: '8ac729fed2d64811b0a9d1a5ffc4b783', title: 'MBF-P02 Gundam Astray Red Frame', author: 'Sketchfab 3D Archive', url: 'https://sketchfab.com/3d-models/8ac729fed2d64811b0a9d1a5ffc4b783' },
    ooqant: { sketchfabId: 'e11b583787f94948874025573a9746f6', title: 'GNT-0000 00 Qan[T] Full Saber', author: 'Sketchfab 3D Archive', url: 'https://sketchfab.com/3d-models/e11b583787f94948874025573a9746f6' },
    lancelot: { sketchfabId: 'dfe50622cd7d4525814c743ac53d96b2', title: 'Z-01 Lancelot (Code Geass)', author: 'Sketchfab 3D Archive', url: 'https://sketchfab.com/3d-models/dfe50622cd7d4525814c743ac53d96b2' },
    vf25f: { sketchfabId: '0c2ae754e22747ce983b10e62b7f6386', title: 'VF-25F Super Messiah (Macross F)', author: 'Sketchfab 3D Archive', url: 'https://sketchfab.com/3d-models/0c2ae754e22747ce983b10e62b7f6386' },
    scopedog: { sketchfabId: '273fc0cd96f642b7951bbfa7d4b57292', title: 'ATM-09-ST Scopedog (VOTOMS)', author: 'Sketchfab 3D Archive', url: 'https://sketchfab.com/3d-models/273fc0cd96f642b7951bbfa7d4b57292' },
    unicorn: { sketchfabId: 'e1f5ecac3fb248edb3fca1e321d60e86', title: 'RX-0 Full Armor Unicorn Gundam', author: 'Sketchfab 3D Archive', url: 'https://sketchfab.com/3d-models/e1f5ecac3fb248edb3fca1e321d60e86' },
    swordfish: { sketchfabId: 'aac759579ac54b4eaa97887a0129e75c', title: 'Swordfish II (Cowboy Bebop)', author: 'Sketchfab 3D Archive', url: 'https://sketchfab.com/3d-models/aac759579ac54b4eaa97887a0129e75c' },
    yamato: { sketchfabId: '526cf6c315dd4056848f1431140d1965', title: 'Space Battleship Yamato', author: 'Sketchfab 3D Archive', url: 'https://sketchfab.com/3d-models/526cf6c315dd4056848f1431140d1965' },
    aerial: { sketchfabId: 'f046373536ac4f61a17229b03fb2365e', title: 'XVX-016 Gundam Aerial (G-Witch)', author: 'Sketchfab 3D Archive', url: 'https://sketchfab.com/3d-models/f046373536ac4f61a17229b03fb2365e' },
    vf31: { sketchfabId: '5d72f4f1c96242b8a8c6a847b10d69a3', title: 'VF-31J Siegfried (Macross Delta)', author: 'Sketchfab 3D Archive', url: 'https://sketchfab.com/3d-models/5d72f4f1c96242b8a8c6a847b10d69a3' }
  };

  root.SRW_WOD.MODELS_3D_DB = {
    // OG1 GBA (Modelado nativo en Blender 5.3 + Exportación GLB PBR)
    'og1:unit:alteisen': {
      glbUrl: './assets/models/alteisen.glb',
      title: 'PTX-003C Alteisen — Pose de Ataque Revolving Stake',
      author: 'SRW WoD Blender Studio',
      hotspots3d: {
        'heat-horn':       { pos: '0.06m 2.68m 0.62m',  normal: '0 0.4 0.9',   target: '0.04m 2.55m 0.40m',  orbit: '-24deg 72deg 2.3m' },
        'square-claymore': { pos: '0.92m 2.12m 0.78m',  normal: '0.3 0 0.95',  target: '0.84m 2.10m 0.62m',  orbit: '32deg 78deg 2.3m' },
        'revolving-stake': { pos: '-1.50m 1.98m 1.32m', normal: '-0.6 0 0.8',  target: '-1.32m 1.98m 1.05m', orbit: '-42deg 80deg 2.3m' },
        'machine-cannon':  { pos: '1.25m 1.30m 0.22m',  normal: '0.8 0 0.6',   target: '1.15m 1.35m 0.14m',  orbit: '58deg 82deg 2.3m' },
        'trump-card':      { pos: '-0.04m 2.09m 0.60m', normal: '0 0 1',       target: '-0.04m 2.05m 0.35m', orbit: '-14deg 80deg 2.8m' }
      }
    },
    // OG2 GBA
    'og2:unit:dygenguar': SF_MODELS.dygenguar,
    // SRW 1 (GB)
    'srw1:unit:rx-78-2': SF_MODELS.rx78,
    'srw1:unit:zeta-gundam': SF_MODELS.zeta,
    'srw1:unit:zz-gundam': SF_MODELS.zz,
    'srw1:unit:nu-gundam': SF_MODELS.nu,
    'srw1:unit:f91-gundam': SF_MODELS.f91,
    'srw1:unit:sazabi': SF_MODELS.sazabi,
    'srw1:unit:zeong': SF_MODELS.zeong,
    'srw1:unit:mazinger-z': SF_MODELS.mazinger,
    'srw1:unit:great-mazinger': SF_MODELS.greatmazinger,
    'srw1:unit:getter-1': SF_MODELS.getter1,
    // SRW 2 (NES)
    'srw2:unit:rx-78-2-srw2': SF_MODELS.rx78,
    'srw2:unit:zeta-srw2': SF_MODELS.zeta,
    'srw2:unit:zz-srw2': SF_MODELS.zz,
    'srw2:unit:nu-srw2': SF_MODELS.nu,
    'srw2:unit:f91-srw2': SF_MODELS.f91,
    'srw2:unit:psyco-gundam-srw2': SF_MODELS.psyco,
    'srw2:unit:white-base-srw2': SF_MODELS.whitebase,
    'srw2:unit:mazinger-z-srw2': SF_MODELS.mazinger,
    'srw2:unit:great-mazinger-srw2': SF_MODELS.greatmazinger,
    'srw2:unit:getter-1-srw2': SF_MODELS.getter1,
    // SRW 3 (SNES)
    'srw3:unit:gp03-dendrobium': SF_MODELS.gp03,
    'srw3:unit:nu-srw3': SF_MODELS.nu,
    'srw3:unit:zeta-srw3': SF_MODELS.zeta,
    'srw3:unit:zz-srw3': SF_MODELS.zz,
    'srw3:unit:f91-srw3': SF_MODELS.f91,
    'srw3:unit:mazinger-z-srw3': SF_MODELS.mazinger,
    'srw3:unit:great-mazinger-srw3': SF_MODELS.greatmazinger,
    // SRW EX (SNES)
    'srwex:unit:dunbine-srwex': SF_MODELS.dunbine,
    'srwex:unit:zeta-srwex': SF_MODELS.zeta,
    'srwex:unit:nu-srwex': SF_MODELS.nu,
    'srwex:unit:mazinger-z-srwex': SF_MODELS.mazinger,
    // 4th SRW (SNES)
    'srw4:unit:nu-srw4': SF_MODELS.nu,
    'srw4:unit:zz-srw4': SF_MODELS.zz,
    'srw4:unit:mazinger-z-srw4': SF_MODELS.mazinger,
    // SRW Advance / A (GBA)
    'srwa:unit:god-gundam-srwa': SF_MODELS.godgundam,
    'srwa:unit:wing-zero-srwa': SF_MODELS.wingzero,
    'srwa:unit:deathscythe-srwa': SF_MODELS.deathscythe,
    'srwa:unit:grendizer-srwa': SF_MODELS.grendizer,
    'srwa:unit:voltes-v-srwa': SF_MODELS.voltesv,
    'srwa:unit:mazinger-z-srwa': SF_MODELS.mazinger,
    // SRW F / F Final (Sega Saturn)
    'srwf:unit:eva-01-srwf': SF_MODELS.eva01,
    'srwf:unit:eva-02-srwf': SF_MODELS.eva02,
    'srwf:unit:gunbuster-srwf': SF_MODELS.gunbuster,
    'srwf:unit:god-gundam-srwf': SF_MODELS.godgundam,
    'srwf:unit:wing-zero-ew-srwf': SF_MODELS.wingzeroew,
    'srwf:unit:nu-srwf': SF_MODELS.nu,
    'srwf:unit:sazabi-srwf': SF_MODELS.sazabi,
    // SRW Alpha (PS1)
    'srwalpha:unit:vf1s-alpha': SF_MODELS.vf1s,
    'srwalpha:unit:eva-01-alpha': SF_MODELS.eva01,
    'srwalpha:unit:gunbuster-alpha': SF_MODELS.gunbuster,
    'srwalpha:unit:wing-zero-ew-alpha': SF_MODELS.wingzeroew,
    'srwalpha:unit:hi-nu-alpha': SF_MODELS.hinu,
    'srwalpha:unit:voltes-v-alpha': SF_MODELS.voltesv,
    // SRW Alpha Gaiden (PS1)
    'srwag:unit:gundam-dx-srwag': SF_MODELS.gundamdx,
    'srwag:unit:wing-zero-ew-srwag': SF_MODELS.wingzeroew,
    'srwag:unit:nu-srwag': SF_MODELS.nu,
    // SRW Reversal / R (GBA)
    'srwr:unit:god-gundam-srwr': SF_MODELS.godgundam,
    'srwr:unit:gundam-dx-srwr': SF_MODELS.gundamdx,
    'srwr:unit:wing-zero-ew-srwr': SF_MODELS.wingzeroew,
    'srwr:unit:voltes-v-srwr': SF_MODELS.voltesv,
    // SRW Destiny / D (GBA)
    'srwd:unit:v2-gundam-srwd': SF_MODELS.v2gundam,
    'srwd:unit:wing-zero-ew-srwd': SF_MODELS.wingzeroew,
    'srwd:unit:nu-srwd': SF_MODELS.nu,
    'srwd:unit:sazabi-srwd': SF_MODELS.sazabi,
    'srwd:unit:mazinger-z-srwd': SF_MODELS.mazinger,
    // SRW Judgement / J (GBA)
    'srwj:unit:freedom-srwj': SF_MODELS.freedom,
    'srwj:unit:justice-srwj': SF_MODELS.justice,
    'srwj:unit:arbalest-srwj': SF_MODELS.arbalest,
    'srwj:unit:tekkaman-blade-srwj': SF_MODELS.tekkaman,
    'srwj:unit:god-gundam-srwj': SF_MODELS.godgundam,
    'srwj:unit:voltes-v-srwj': SF_MODELS.voltesv,
    // 2nd SRW Alpha (PS2)
    'srwalpha2:unit:dygenguar-a2': SF_MODELS.dygenguar,
    'srwalpha2:unit:star-gaogaigar-a2': SF_MODELS.gaogaigar,
    'srwalpha2:unit:crossbone-x1-a2': SF_MODELS.crossbone,
    'srwalpha2:unit:hi-nu-a2': SF_MODELS.hinu,
    'srwalpha2:unit:wing-zero-ew-a2': SF_MODELS.wingzeroew,
    // 3rd SRW Alpha (PS2)
    'srwalpha3:unit:dygenguar-a3': SF_MODELS.dygenguar,
    'srwalpha3:unit:genesic-gaogaigar-a3': SF_MODELS.gaogaigar,
    'srwalpha3:unit:temjin-747j-a3': SF_MODELS.temjin,
    'srwalpha3:unit:freedom-a3': SF_MODELS.freedom,
    'srwalpha3:unit:gunbuster-a3': SF_MODELS.gunbuster,
    'srwalpha3:unit:eva-01-a3': SF_MODELS.eva01,
    'srwalpha3:unit:hi-nu-a3': SF_MODELS.hinu,
    // SRW Z (PS2)
    'srwz:unit:nirvash-z': SF_MODELS.nirvash,
    'srwz:unit:strike-freedom-z': SF_MODELS.strikefreedom,
    'srwz:unit:gundam-dx-z': SF_MODELS.gundamdx,
    'srwz:unit:zeta-z': SF_MODELS.zeta,
    // SRW W (Nintendo DS)
    'srww:unit:astray-red-w': SF_MODELS.astrayred,
    'srww:unit:genesic-gaogaigar-w': SF_MODELS.gaogaigar,
    'srww:unit:arbalest-w': SF_MODELS.arbalest,
    'srww:unit:tekkaman-blade-w': SF_MODELS.tekkaman,
    'srww:unit:freedom-w': SF_MODELS.freedom,
    'srww:unit:justice-w': SF_MODELS.justice,
    'srww:unit:wing-zero-ew-w': SF_MODELS.wingzeroew,
    // 2nd SRW Z (PSP)
    'srwz2:unit:lancelot-z2': SF_MODELS.lancelot,
    'srwz2:unit:vf25f-z2': SF_MODELS.vf25f,
    'srwz2:unit:scopedog-z2': SF_MODELS.scopedog,
    'srwz2:unit:shin-mazinger-z2': SF_MODELS.mazinger,
    'srwz2:unit:wing-zero-z2': SF_MODELS.wingzero,
    // SRW UX (Nintendo 3DS)
    'srwux:unit:oo-qant-ux': SF_MODELS.ooqant,
    'srwux:unit:strike-freedom-ux': SF_MODELS.strikefreedom,
    'srwux:unit:vf25f-ux': SF_MODELS.vf25f,
    // SRW V (HD)
    'srwv:unit:yamato-v': SF_MODELS.yamato,
    'srwv:unit:unicorn-v': SF_MODELS.unicorn,
    'srwv:unit:eva-01-v': SF_MODELS.eva01,
    'srwv:unit:oo-qant-v': SF_MODELS.ooqant,
    'srwv:unit:strike-freedom-v': SF_MODELS.strikefreedom,
    'srwv:unit:zz-v': SF_MODELS.zz,
    // SRW X (HD)
    'srwx:unit:hi-nu-x': SF_MODELS.hinu,
    'srwx:unit:wing-zero-ew-x': SF_MODELS.wingzeroew,
    // SRW T (HD)
    'srwt:unit:swordfish-t': SF_MODELS.swordfish,
    'srwt:unit:star-gaogaigar-t': SF_MODELS.gaogaigar,
    'srwt:unit:gunbuster-t': SF_MODELS.gunbuster,
    'srwt:unit:god-gundam-t': SF_MODELS.godgundam,
    'srwt:unit:nu-t': SF_MODELS.nu,
    'srwt:unit:scopedog-t': SF_MODELS.scopedog,
    // SRW 30 (30th Anniversary)
    'srw30:unit:final-gaogaigar-30': SF_MODELS.gaogaigar,
    'srw30:unit:lancelot-sin-30': SF_MODELS.lancelot,
    'srw30:unit:v2-ab-30': SF_MODELS.v2gundam,
    'srw30:unit:nu-30': SF_MODELS.nu,
    // SRW Y (2025)
    'srwy:unit:aerial-y': SF_MODELS.aerial,
    'srwy:unit:vf31j-y': SF_MODELS.vf31,
    'srwy:unit:god-gundam-y': SF_MODELS.godgundam,
    'srwy:unit:lancelot-sin-y': SF_MODELS.lancelot,
    'srwy:unit:nu-y': SF_MODELS.nu
  };

  // Hotspots calibrados sobre las siluetas 1:1 Oficial / Real-Scale de OG1 GBA
  root.SRW_WOD.WEAPON_HOTSPOTS = {
    'alteisen': [
      {
        id: 'heat-horn',
        weaponMatch: 'Heat Horn',
        partName: 'Heat Horn (Cuerno Térmico Frontal)',
        x: 42, y: 14, zoom: 2.35,
        zone: 'Cabeza / Sensor Principal',
        engineering: 'Cuchilla de aleación de titanio montada sobre la frente del Alteisen. Al activarse alcanza temperaturas incandescentes para embestir blindajes enemigos a quemarropa tras una carga de propulsores.'
      },
      {
        id: 'square-claymore',
        weaponMatch: 'Square Claymore',
        partName: 'Square Claymore (Baterías de Hombro)',
        x: 68, y: 26, zoom: 2.15,
        zone: 'Hombreras Blindadas',
        engineering: 'Compuertas frontales en ambos hombros que liberan cientos de rodamientos metálicos de alta densidad a velocidad supersónica. Devastador a corta distancia contra objetivos masivos o formaciones cerradas.'
      },
      {
        id: 'revolving-stake',
        weaponMatch: 'Revolving Stake',
        partName: 'Revolving Stake (Estaca Revólver)',
        x: 19, y: 46, zoom: 2.35,
        zone: 'Antebrazo Derecho',
        engineering: 'El arma insignia de Kyosuke Nanbu: un ariete perforador de tungsteno impulsado por un tambor giratorio de 6 cartuchos explosivos. Diseñado para atravesar campos de energía y blindaje pesado de un solo golpe.'
      },
      {
        id: 'machine-cannon',
        weaponMatch: '3-Barrel Machine Cannon',
        partName: '3-Barrel Machine Cannon',
        x: 84, y: 49, zoom: 2.35,
        zone: 'Antebrazo Izquierdo',
        engineering: 'Cañón automático rotativo de triple cañón para fuego de supresión, interceptación de misiles y debilitamiento de enemigos mientras el Alteisen acorta distancia.'
      },
      {
        id: 'trump-card',
        weaponMatch: 'Trump Card',
        partName: 'Asalto Total — Trump Card / Rampage Ghost',
        x: 47, y: 36, zoom: 1.85,
        zone: 'Núcleo Torácico y Propulsores',
        engineering: 'Descarga sincronizada de todo el arsenal del Alteisen a máxima aceleración: ráfaga de Machine Cannon, detonación frontal de Square Claymore y remate perforante con Revolving Stake.'
      }
    ],

    'cybuster': [
      {
        id: 'discutter',
        weaponMatch: 'Discutter',
        partName: 'Discutter (Espada Elemental)',
        x: 16, y: 58, zoom: 2.25,
        zone: 'Mano Derecha',
        engineering: 'Espada forjada con tecnología alquímica de La Gias que canaliza energía pránica (Prana) de Masaki Andoh. Su filo vibra en resonancia con el viento elemental para tajar blindajes pesados.'
      },
      {
        id: 'high-familiar',
        weaponMatch: 'High Familiar',
        partName: 'High Familiar (Familiares de Viento)',
        x: 75, y: 25, zoom: 2.1,
        zone: 'Alerones Dorsales',
        engineering: 'Unidades remotas autónomas guiadas por los gatos familiares Kuro y Shiro, lanzadas desde los alerones plateados para ataques multidireccionales de largo alcance.'
      },
      {
        id: 'cyflash',
        weaponMatch: 'Cyflash',
        partName: 'Cyflash (Descarga MAP Pránica)',
        x: 44, y: 31, zoom: 2.2,
        zone: 'Cristal Astral del Pecho',
        engineering: 'Libera un pulso omnidireccional de energía astral desde el reactor elemental del pecho. Famoso en toda la saga por limpiar escuadrones enemigos enteros sin dañar aliados.'
      },
      {
        id: 'akashic-buster',
        weaponMatch: 'Akashic Buster',
        partName: 'Akashic Buster (Cybird)',
        x: 43, y: 19, zoom: 2.15,
        zone: 'Cresta Aviar / Transformación',
        engineering: 'Cybuster adopta su forma Cybird envuelto en un fénix de llamas astrales y dibuja un círculo mágico antes de embestir al objetivo a velocidad hipersónica.'
      },
      {
        id: 'cosmo-nova',
        weaponMatch: 'Cosmo Nova',
        partName: 'Cosmo Nova (Técnica Definitiva)',
        x: 45, y: 43, zoom: 2.0,
        zone: 'Núcleo Elemental',
        engineering: 'El ataque supremo del Señor Elemental del Viento: concentra energía estelar de La Gias en micro-supernovas que colapsan directamente sobre el objetivo.'
      }
    ],

    'srx': [
      {
        id: 'dominion-eyes',
        weaponMatch: 'Gaun Genocider',
        partName: 'Dominion Eyes / Gaun Genocider',
        x: 48, y: 15, zoom: 2.4,
        zone: 'Visor Principal (Cabeza R-1)',
        engineering: 'Visor esmeralda de alta sensibilidad psíquica que amplifica la telequinesis de Ryusei para disparar el rayo concentrado Gaun Genocider.'
      },
      {
        id: 'r2-shoulders',
        weaponMatch: 'Zol Orichalconium',
        partName: 'Hombreras R-2 / Motor Tronium',
        x: 28, y: 24, zoom: 2.1,
        zone: 'Bloques de Hombro (R-2 Powered)',
        engineering: 'Los módulos de R-2 Powered aportan blindaje Zol Orichalconium y el colosal Motor Tronium que alimenta la salida de potencia de 50 metros del SRX.'
      },
      {
        id: 'hi-finger-launcher',
        weaponMatch: 'Hi-Finger Launcher',
        partName: 'Hi-Finger Launcher',
        x: 19, y: 42, zoom: 2.25,
        zone: 'Guanteletes Pesados',
        engineering: 'Cañones de energía integrados en los dedos y antebrazos masivos del SRX, capaces de desatar descargas rápidas contra múltiples objetivos.'
      },
      {
        id: 'telekinetic-wings',
        weaponMatch: 'Telekinetic Missile',
        partName: 'Alerones R-3 / Telekinetic Field',
        x: 70, y: 18, zoom: 2.1,
        zone: 'Mochila Dorsal (R-3 Powered)',
        engineering: 'Los estabilizadores traseros derivados de R-3 Powered canalizan la barrera T-Link Field y guían proyectiles telequinéticos.'
      },
      {
        id: 'tenjou-tenga',
        weaponMatch: 'Tenjou Tenga',
        partName: 'Núcleo Tronium — Tenjou Tenga Nendou Bakusai Ken',
        x: 49, y: 31, zoom: 2.0,
        zone: 'Pecho Central',
        engineering: 'Sobrecarga conjunta de la energía psíquica de Ryusei, Rai y Aya a través del reactor Tronium para ejecutar el golpe definitivo del Proyecto SRX.'
      }
    ],

    'weissritter': [
      {
        id: 'oxtongue',
        weaponMatch: 'Oxtongue Launcher',
        partName: 'Oxtongue Launcher (Modos B / E / W)',
        x: 15, y: 42, zoom: 2.2,
        zone: 'Brazo Derecho',
        engineering: 'Rifle de francotirador híbrido capaz de disparar proyectiles sólidos perforantes (Modo B), haces de partículas de largo alcance (Modo E) o ráfaga combinada (Modo W).'
      },
      {
        id: 'split-beam',
        weaponMatch: 'Split Beam Cannon',
        partName: 'Split Beam Cannon (Triple Cañón)',
        x: 73, y: 47, zoom: 2.35,
        zone: 'Antebrazo Izquierdo',
        engineering: 'Emisor de haz de tres puntas optimizado para combate a media distancia y disparos precisos tras maniobras aéreas.'
      },
      {
        id: 'tesla-wings',
        weaponMatch: 'Plasma Cutter',
        partName: 'Alas Tesla Drive',
        x: 76, y: 24, zoom: 2.1,
        zone: 'Propulsores Dorsales',
        engineering: 'Sistema de vuelo atmosférico con aletas vectoriales que otorga al Weissritter agilidad aérea sobresaliente para cubrir al Alteisen.'
      }
    ],

    'r-1': [
      {
        id: 't-link-head',
        weaponMatch: 'T-Link Knuckle',
        partName: 'Sistema T-Link (Unidad Craneal)',
        x: 48, y: 16, zoom: 2.35,
        zone: 'Cabeza / Interfaz Psíquica',
        engineering: 'Amplificador neuro-telequinético que traduce las ondas mentales de Ryusei Date en precisión de combate y barreras de energía.'
      },
      {
        id: 'g-revolver',
        weaponMatch: 'G-Revolver',
        partName: 'G-Revolver Doble',
        x: 29, y: 48, zoom: 2.25,
        zone: 'Funda de Cadera',
        engineering: 'Pistolas revólver de gran calibre montadas en los faldones laterales para ataques rápidos tras movimiento (Post-Move).'
      },
      {
        id: 'r-wing',
        weaponMatch: 'Boosted Rifle',
        partName: 'Alerones R-Wing / Transformación',
        x: 68, y: 18, zoom: 2.1,
        zone: 'Módulo Dorsal',
        engineering: 'Módulo aerodinámico que permite al R-1 transformarse en el caza de alta velocidad R-Wing o acoplarse como torso y cabeza del SRX.'
      }
    ],

    'grungust': [
      {
        id: 'final-beam',
        weaponMatch: 'Final Beam',
        partName: 'Cristal Estelar — Final Beam',
        x: 42, y: 29, zoom: 2.25,
        zone: 'Emblema Torácico',
        engineering: 'Emisor de plasma de altísima potencia integrado en la estrella dorada del pecho; derrite acorazados enemigos en una sola línea de fuego.'
      },
      {
        id: 'turbine-shoulders',
        weaponMatch: 'Spiral Attack',
        partName: 'Turbinas de Hombro (Wing Gust / Gust Lander)',
        x: 70, y: 18, zoom: 2.15,
        zone: 'Hombreras Turbina',
        engineering: 'Propulsores masivos que permiten al Grungust transformarse en el caza Wing Gust y en el tanque pesado Gust Lander.'
      },
      {
        id: 'boost-knuckle',
        weaponMatch: 'Boost Knuckle',
        partName: 'Boost Knuckle / Keito Raikoken',
        x: 67, y: 42, zoom: 2.2,
        zone: 'Antebrazos Reforzados',
        engineering: 'Puños propulsados por cohetes que también empuñan la gigantesca espada Keito Raikoken (Espada de la Calamidad) en su técnica definitiva.'
      }
    ],

    'r-2-powered': [
      {
        id: 'hi-zol',
        weaponMatch: 'Hi-Zol Launcher',
        partName: 'Twin Hi-Zol Launcher (5 Cañones)',
        x: 45, y: 16, zoom: 2.2,
        zone: 'Hombros Superiores (Plus Parts)',
        engineering: 'Batería doble de cañones de partículas de cinco tubos acoplada sobre los hombros, alimentada directamente por el Motor Tronium.'
      },
      {
        id: 'plus-shield',
        weaponMatch: 'Magna Beam Rifle',
        partName: 'Blindaje Plus Parts / Escudo Izquierdo',
        x: 78, y: 45, zoom: 2.15,
        zone: 'Brazo Izquierdo',
        engineering: 'Escudo pesado Zol Orichalconium que absorbe fuego concentrado mientras Rai ejecuta fuego de artillería de precisión.'
      },
      {
        id: 'tronium-chest',
        weaponMatch: 'Tronium',
        partName: 'Reactor Tronium Central',
        x: 48, y: 36, zoom: 2.25,
        zone: 'Torso Acorazado',
        engineering: 'El corazón energético del equipo SRX; provee energía casi inagotable para armas pesadas y la combinación Variable Formation.'
      }
    ],

    'r-3-powered': [
      {
        id: 'strike-shield',
        weaponMatch: 'Strike Shield',
        partName: 'Strike Shields (4 Módulos T-Link)',
        x: 65, y: 15, zoom: 2.2,
        zone: 'Batería Superior',
        engineering: 'Cuatro escudos telequinéticos dirigidos por la mente de Aya Kobayashi; rodean objetivos a distancia y proyectan escudos defensivos.'
      },
      {
        id: 'telekinetic-laser',
        weaponMatch: 'Telekinetic Laser',
        partName: 'Telekinetic Laser Cannon',
        x: 72, y: 51, zoom: 2.2,
        zone: 'Cañón Principal',
        engineering: 'Cañón láser de largo alcance sincronizado con ondas telequinéticas para perforar barreras desde la retaguardia.'
      },
      {
        id: 'plus-pods',
        weaponMatch: 'Telekinetic Missile',
        partName: 'Pods Plus Parts (Estabilizadores)',
        x: 24, y: 28, zoom: 2.15,
        zone: 'Módulo Trasero',
        engineering: 'Propulsores masivos de vuelo espacial que conforman las piernas y mochila del SRX al combinarse.'
      }
    ],

    'granzon': [
      {
        id: 'gravitron-cannon',
        weaponMatch: 'Gravitron Cannon',
        partName: 'Núcleo Gravitatorio — Gravitron Cannon',
        x: 45, y: 29, zoom: 2.3,
        zone: 'Reactor Central del Pecho',
        engineering: 'Generador de ondas gravitatorias extremas capaz de aplastar ejércitos enteros en área (MAP) distorsionando el espacio-tiempo.'
      },
      {
        id: 'black-hole-cluster',
        weaponMatch: 'Black Hole Cluster',
        partName: 'Emisores de Singularidad — Black Hole Cluster',
        x: 73, y: 41, zoom: 2.25,
        zone: 'Orbes de Antebrazo',
        engineering: 'Los orbes anaranjados de sus antebrazos proyectan micro-agujeros negros artificiales que engullen y desintegran el objetivo.'
      },
      {
        id: 'distortion-field',
        weaponMatch: 'Worm Smasher',
        partName: 'Generadores de Distortion Field',
        x: 22, y: 20, zoom: 2.15,
        zone: 'Hombreras Cornudas',
        engineering: 'Curvan el espacio alrededor del Granzon para reducir drásticamente cualquier impacto físico o de energía enemigo.'
      }
    ],

    'valsione': [
      {
        id: 'psychoblaster',
        weaponMatch: 'Psychoblaster',
        partName: 'Cristal Frontal — Psychoblaster (MAP)',
        x: 45, y: 24, zoom: 2.3,
        zone: 'Tiara y Núcleo Torácico',
        engineering: 'Amplificador psiónico diseñado por Bian Zoldark que emite ondas destructivas en área alrededor del Valsione sin dañar aliados.'
      },
      {
        id: 'cross-smasher',
        weaponMatch: 'Cross Smasher',
        partName: 'Alerones de Energía — Cross Smasher',
        x: 78, y: 37, zoom: 2.15,
        zone: 'Alerones Dorsales',
        engineering: 'Estabilizadores de alta movilidad que canalizan haces cruzados de plasma de alta velocidad.'
      },
      {
        id: 'divine-arm',
        weaponMatch: 'Divine Arm',
        partName: 'Sistema de Combate — Divine Arm',
        x: 24, y: 45, zoom: 2.25,
        zone: 'Antebrazos',
        engineering: 'Espada de partículas de combate cercano manejada con la agilidad humanoide extrema del Valsione.'
      }
    ]
  };
})(window);
