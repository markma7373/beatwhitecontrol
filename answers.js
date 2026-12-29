// The code gives the color and word lengths, including punctuation in each word.
// The first SHA-256 hash identifies the answer in saved progress.
const answers = [
  {
    code: 'W11_2_3_5',
    hashes: [
      '2d05ab9095fe46158e10551287977a05c9f5cd7df1995019c23a4ca7157c2f42',
    ],
  },
  {
    code: 'W7_3_5_4',
    hashes: [
      '0e020603920344d70dd9138ebd2d4436f1cf02db7ac8ac5c1870f0800cdf4b1f',
    ],
  },
  {
    code: 'W5_7',
    hashes: [
      'a2fdd4759131892a43db68c86efdfe1ba505b2c47b74e8fcb62fa23f821cea3e',
    ],
  },
  {
    code: 'W7_9_5',
    hashes: [
      '20ce866ac3576a46056b2b758b8bb008a1191c33ced1fd42665c934af7fd9913',
      'f1ff4efea407e69c58832712d22c89137ea5f529c9c673d7a80b3ca234802944',
    ],
  },
  {
    code: 'W6_2_3_5',
    hashes: [
      '1a48480c3da604794f6fdb2909f0e14c193e7b2a1023851972d3872cc964a52d',
    ],
  },
  {
    code: 'W8_2_5',
    hashes: [
      '42e0ecf4a2344bb8f1129cb0df66a825a170c5ec544befec92480a826f24795a',
      '3802d7d45b9254acf8444b11e253113036095913db7bac3662b3f39f7f832bad',
    ],
  },
  {
    code: 'W6_2_3_6',
    hashes: [
      '4569a446f5b332c1a29374ce871b8eb67486ef73140d0b5f7e1811fc8dc5225a',
    ],
  },
  {
    code: 'W6_11',
    hashes: [
      '5f62401ef5cfe2bd1de3abd9069f69901843632b5abd5fec90601539a72266e0',
    ],
  },
  {
    code: 'W7_2_7',
    hashes: [
      'b0340acad8367932e9e89a35b1a6d9e40ba1f0b61646e6cb2b1aa49602206989',
    ],
  },
  {
    code: 'W9_5',
    hashes: [
      '54900e7695a02923a4d791afe9549d705c28c3ccf4478a3e1bf39424b8e5bbdb',
    ],
  },
  {
    code: 'W6_9',
    hashes: [
      'eec6d76259d63e30f15cb55f7b21ca2889bcf6b35a733f5d7ba778aeb55f7bc0',
    ],
  },
  {
    code: 'W8_8',
    hashes: [
      '8c29aae14ef5af78ac694daaaaa03218b4bd8eed5dd259fd3bf89c59477b4270',
    ],
  },
  {
    code: 'W6_10',
    hashes: [
      '4be7a5a7bcf584eee0797a89524125978154ab4b6f1375480e1ca656a2efb7d1',
    ],
  },
  {
    code: 'W10_6',
    hashes: [
      '534ce65a8f2709ef1557720e66f7038071a521c3ec9502c27bec9bb8716a8676',
    ],
  },
  {
    code: 'W7_10',
    hashes: [
      'bfd5e938caadfe5cf56f619280939f8769b9735d440587d253821636ac732514',
    ],
  },
  {
    code: 'W4_2_3_5',
    hashes: [
      '5bda42eda27563b0d6893bc4e22981351f0684b36f1450826eba23acb313c078',
    ],
  },
  {
    code: 'W10_7',
    hashes: [
      '8eb826f0d9a6dbaa26ce1eba52bd74b2e1e907f2cbaf7a62ea6c4f64ddc09748',
    ],
  },
  {
    code: 'W8_10',
    hashes: [
      '4d5879cb111dbad43f4375cb6481322adccc8abc249007a344dcbc09e04251ef',
    ],
  },
  {
    code: 'W6_2_9',
    hashes: [
      'ed64d8af637f69a59f1eff59f57e0bb6209b199934fde6795483ac93e7c73af3',
    ],
  },
  {
    code: 'W8_4',
    hashes: [
      '8caeedfc36f59b83e9b609638c7cb948b632757117599c5cbdf5c0aaf6fedbc8',
    ],
  },
  {
    code: 'W7_8_7',
    uppercaseFirstWord: true,
    hashes: [
      '517eedf06ba95ef462940c27d299a56f39fea5574d3566a440d4ff23b26b4ca1',
    ],
  },
  {
    code: 'W8_10b',
    hashes: [
      '31567c9a1c272f23348cac297b90603ccbd9176deca057eb98105af9fb54af6c',
    ],
  },
  {
    code: 'W8_1_4_6_1_3',
    hashes: [
      'b7785321a005dadabc5e4a4b1c5e1d5b5335f4b55987aa6e93fd636d1b127174',
    ],
  },
  {
    code: 'W5_10',
    hashes: [
      'df582d0dece9fc2e6c674cfd21d3b7dfde2a2fdea7fa558cbb5fe8a9882bc6f0',
    ],
  },
  {
    code: 'W7_12',
    hashes: [
      '0a83512655123db8c8d7187974d6126780a8ae253c0f78e772c0f2d9bcf18ba9',
      '219d5f5aa91de07455b090da1e01d7c89cb9ee9db0418762ab8c5b67dfb9352b',
    ],
  },
  {
    code: 'U6_9',
    hashes: [
      '5e2227e065c1453598eee0041f4d55085125edfb2425a30269906bb41688a52a',
    ],
  },
  {
    code: 'U4_7',
    hashes: [
      '293f0d74280fabfe49e725b297c7f5c2c0f6dc7ee726f42e0644709c38ab80fa',
    ],
  },
  {
    code: 'U8_7',
    hashes: [
      '4923c116e3993ec1e0c6777a611d110788a6c692d65f3b8ea573c274040a79e8',
    ],
  },
  {
    code: 'U4_5',
    unIverse: true,
    hashes: [
      'f3c1908b5547c79e544744ba8c37fdec0ba009d5ab9418fc7846678e099cb81a',
    ],
  },
  {
    code: 'U9_6',
    hashes: [
      'a50f11350235aaf7fa101cb9aba6356ff99a52c8dcf3d3aba166fe38c9f9d39a',
    ],
  },
  {
    code: 'U7_10',
    hashes: [
      '6ee8532bff1081970735f71ab8035dc07ce6c478e9f6d5a7ae75b42e3f224005',
    ],
  },
  {
    code: 'U8_5',
    hashes: [
      'a0ed2e5708a9099b8f69fcfe749f84394985d13afcdc2dfbe5fa8b662e5becd4',
    ],
  },
  {
    code: 'U8_2_7',
    hashes: [
      'c23d2d12fe602c791907dc90d96810d5811ce75705dfde88b88909c32e40b742',
      '8a5b5aba4924121aaa19222206468a7749952655aff5d57e9f6cb1fe5c10bfd9',
    ],
  },
  {
    code: 'U2_8_3_6',
    hashes: [
      '41207f70053419d2a0922763a2466ef3ce8334d4a1645b9c8300cde8206866d7',
    ],
  },
  {
    code: 'U8_8',
    hashes: [
      'b6661098f6c1c0d7d812f9493d30f0adcf2072a64b9149b126ae6ece5186dacb',
    ],
  },
  {
    code: 'U12_10_5',
    hashes: [
      'f6edfa1dc13d95089176bf9da32812bc5123f6693edf1dc6f41aedd855893de2',
    ],
  },
  {
    code: 'U8_6',
    hashes: [
      'a57712a775b5a07187ee39381f4b349acbdd4d6b6fc9e9e9ab2e9483075c8f14',
      '9952eb70942e2e5b4b0acccc0ee603d37f3a280d21395242975af0578e3815ff',
      '858886c01ac6d5f14ec60118eef77ab72a4714851a7fe88efa1ef63699047fa2',
    ],
  },
  {
    code: 'B13',
    hashes: [
      '0dbf2f09a8333c9e016929377336c34fb1070dffbb9ce313b5aee629aa29e2d3',
    ],
  },
  {
    code: 'B4_9',
    hashes: [
      '5eb04d434be7e58f69fc20de6a6588bf4cdf81607324fe1edee33cfc62814116',
    ],
  },
  {
    code: 'B7_7',
    hashes: [
      'cf8a3505088b33a36d8791ec01764604f051b3b539345a2de9c05763ce90939b',
    ],
  },
  {
    code: 'B7_9_6',
    hashes: [
      'f06337883d30382f0149246586dca80c619abcb79934c3884cb2a08a6d3ee267',
      'd6499ec476913fa34472b1a35d2a37d34b798f94251adb347e4060147a43ef40',
    ],
  },
  {
    code: 'B8_8',
    hashes: [
      'ea67cfb269fdd0efe983f0eaf25e374b1ac0f0688955aa64f7c47f0c33bb0050',
    ],
  },
  {
    code: 'B8_3_4_4',
    hashes: [
      'd5dc8578a9a6060229d501af8bee0e625aa1c5ba8ce14cbf989b92451df8c530',
    ],
  },
  {
    code: 'B6_6_3_4',
    hashes: [
      '4293ffc287a4d22a9b003f15bcc9f28f08d57880425e8899bd3576c6802bf586',
    ],
  },
  {
    code: 'B9_8',
    hashes: [
      '0bfdbc806668e60924c4f9b8ea3eccbc4cd6182cfb2d77289b01de536c8b5c0c',
    ],
  },
  {
    code: 'B7_2_6',
    hashes: [
      'fd0281dd2cb53fb8849cdf23ce4b22c59fdc6c8c6c3f482fe0f79e9182d1ed4e',
      '6b44db5d8eefbc2980652aeca391a71063fd5b2fc1adb36b905e97ddc85aed11',
      'f69888f4ee357237af6ba82e16d08a591e5b0dc04ebce130d4b226e279bf43e0',
      '82bf578bad7535deee43e63d34c465c06600b1d6b6218c4f1a9ae4be4e4f2ce1',
    ],
  },
  {
    code: 'R7_10',
    hashes: [
      '62cc919067108a8374aa56aacc5f47f41f0c1978c49f4a34e6ffa41313e281f5',
    ],
  },
  {
    code: 'R7_5_2_4',
    hashes: [
      '36c0a3049d548ab628ec8e72dce2e2ecc46aaf70f61da66050fb0eb12284d4a0',
    ],
  },
  {
    code: 'R5_2_3_14',
    hashes: [
      '68a3573d3f90b5d48c93228d5b321e14c5d8147cd6fbc47b9ac8e1ee02160c9d',
      'd896f79bf864e912e02f6b02cb3763a2cd5ddd07f4a699fd1864e4893ad478eb',
    ],
  },
  {
    code: 'R8_11',
    hashes: [
      '9456ee0fd2a9321a6fcd7a6d5805e9d544bb750295f593da2ef0739246420812',
    ],
  },
  {
    code: 'R6_7',
    hashes: [
      'f49b0b8656fc335147240f5a464e024abe98bc87bc1a5d40f816625ed512257e',
    ],
  },
  {
    code: 'R6_2_8_4',
    hashes: [
      '407008e60ca7dcf8dcde22bf7191ef2f0d0ec8e28dd250fa3ea3f292d03448d0',
    ],
  },
  {
    code: 'R4_10_9',
    hashes: [
      '7b4efb125313d8daf065e46c45bf7c785694bfe412ac1d31943c61a0ce1967db',
    ],
  },
  {
    code: 'R3_6',
    hashes: [
      '897754a68a7914a9a3497c8e2ee8cc164e5fefa9262f414e0e9e26c3767e7af9',
    ],
  },
  {
    code: 'R7_8',
    hashes: [
      'a329f500c07fce2b129a2fc23facc466cc24f564e1b1be218d3e795ba084d39b',
    ],
  },
  {
    code: 'R7_7_8',
    hashes: [
      'dd9e7054c5dc199f2aa4c2ff577ff830b222ddf83df80e0109a27a395ade9309',
    ],
  },
  {
    code: 'R10_5',
    hashes: [
      'e61c355a91d2c94b3f5e82301401dee679761065c129cc96ac69016b02311fa7',
    ],
  },
  {
    code: 'R5_2_3',
    hashes: [
      'bdda55f6108dbeab20108159a7d3e0105f0ab1790fbd0be4a936bddd75e639a8',
    ],
  },
  {
    code: 'G7_8_6',
    hashes: [
      '3714124e228ee8b461d4167d3e981bfb5aac7f345318f4af9e774b4681e4ae9e',
    ],
  },
  {
    code: 'G5_7_3_6',
    hashes: [
      'daa514ebb42de555ee132e57e30fe1696fd5ef6291e9ba25be5b990c7b75d66a',
      '5cde996c585f6dbe88f372c5ad1e6f8cdd980793dc9c4841626d1dc90d8a5ed4',
    ],
  },
  {
    code: 'G9_8',
    hashes: [
      '48d637c6b68edb4b6fb42cc87719c90ca27c567738ac815c777fda3accbd0436',
    ],
  },
  {
    code: 'G9_2_3_5',
    hashes: [
      '287b17fa4bfbfa1cbc4964f0c32d6061fa13a952ad415ef87bd5c885d9a010e7',
      '1c8ba30662146fce20ac19666874d308f5fba0f15a5851ff85aaa9a50455d1da',
    ],
  },
  {
    code: 'G3_3_6',
    hashes: [
      'f7c91bb081f0391ff3532f7a748415146b40b7c730aaf15e22ba48685498779b',
    ],
  },
  {
    code: 'G5_3_5_6',
    hashes: [
      '8e2bdc6fe2b71df0fc732bd9b3884e488249ff159c8481b2a0225d8eb24dcff8',
    ],
  },
  {
    code: 'G9_6',
    hashes: [
      '7107c44f41781e10bd9670c91f775110a3dd2231dbb56dad8a9a2be2ae4125f1',
    ],
  },
  {
    code: 'G5_2_7',
    hashes: [
      '06bfc5596b3a56666424dd9e8e7b7a20a1b3649f303e858276b1df1f5a5d47ee',
    ],
  },
  {
    code: 'Z6_9_12',
    hashes: [
      '75263a4ab65123472993bc809db100a5c9c4697d85b75c01d8377d3b1c412808',
    ],
  },
  {
    code: 'A4_10',
    hashes: [
      'ca9801a4299f2a627bc21abcbf8ae18da3c0550de5a7aca86097ad4f7dbf006c',
    ],
  },
  {
    code: 'A11_7',
    hashes: [
      'd26ebac238e925544d7ec5da97f74f9b5ee119e96a89a4678272d86aa796003f',
    ],
  },
  {
    code: 'A11_9',
    hashes: [
      '84b88f4471255c45e8b9ec1510f8aab1bfa2f69a74ba8db995b25b6491fae5b1',
    ],
  },
  {
    code: 'L7_2_3_7',
    hashes: [
      'ab4024491cda9a76716df94113ab7b45be23ca5c9f20d3f0085926530c7f8527',
    ],
  },
  {
    code: 'L6_4',
    hashes: [
      '7ac7b9af884793fb5f9fda99489407b0b4313d08bbddb7f2cb9329d3b65ce9d7',
    ],
  },
];
