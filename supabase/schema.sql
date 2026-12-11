-- =============================================================
-- Duck Shop — Schema + Seed
-- Colar no SQL Editor em: https://supabase.com/dashboard
-- =============================================================

CREATE TABLE IF NOT EXISTS products (
  id              INTEGER PRIMARY KEY,
  name            TEXT NOT NULL,
  description     TEXT NOT NULL,
  price           NUMERIC(10,2) NOT NULL,
  image           TEXT NOT NULL,
  category        TEXT NOT NULL,
  in_stock        BOOLEAN NOT NULL DEFAULT TRUE,
  emoji           TEXT,
  placeholder_bg  TEXT,
  is_new          BOOLEAN NOT NULL DEFAULT FALSE,
  image_position  TEXT,
  created_at      TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

-- RLS: leitura pública, escrita só autenticada
ALTER TABLE products ENABLE ROW LEVEL SECURITY;

CREATE POLICY "Leitura pública" ON products
  FOR SELECT USING (TRUE);

-- =============================================================
-- Seed — produtos atuais
-- =============================================================

INSERT INTO products (id, name, description, price, image, category, in_stock, emoji, placeholder_bg, is_new, image_position) VALUES

  -- Animais
  (1,  'Bee Duck',         'Um pato abelha, quase atuou em Bee Movie. Um doce de pato. Ele tem o mel.',
       15.00, '/bee.webp', 'Animais', TRUE, NULL, NULL, FALSE, NULL),

  -- Personagens
  (2,  'Dwight Duck',      'Dispensa apresentações. Mestre do escritório, do Aikido e em colher beterrabas superiores.',
       20.00, '/dwight.jfif', 'Personagens', TRUE, NULL, NULL, FALSE, NULL),
  (3,  'Shakespeare Duck', 'Quack ou não quack? Eis a questão.',
       20.00, '/shakespeare.webp', 'Personagens', TRUE, NULL, NULL, FALSE, NULL),
  (5,  'Paw Patrol Duck',  'Direto da Patrulha Patolina, vem o nosso mais ilustre patolheiro.',
       15.00, '/paw.webp', 'Personagens', FALSE, NULL, NULL, FALSE, NULL),
  (11, 'Fiona',            'De dia princesa, de noite um pato. Apenas.',
       21.99, '/fiona.jpg', 'Personagens', TRUE, NULL, '#1d3557', TRUE, NULL),
  (12, 'GanDuck',          'You shall not quack. Chapéu cinza, cajado mágico e sabedoria milenar.',
       21.99, '/ganduck.jpg', 'Personagens', TRUE, NULL, '#4a4e69', TRUE, NULL),
  (13, 'It, the duck',     'Tirem as crianças da sala!',
       19.99, '/it-the-duck.jpg', 'Personagens', TRUE, NULL, '#3d405b', TRUE, NULL),
  (14, 'Ozzy Osduck',      'O pato que faz os morcegos perderem a cabeça!',
       17.99, '/ozzy-osduck.jpg', 'Personagens', TRUE, NULL, '#6d6875', TRUE, NULL),
  (15, 'BeetleDuck',       'Preto, branco e definitivamente ousado. O pato que você não vai ousar chamar 3 vezes.',
       13.99, '/beetleduck.jfif', 'Personagens', TRUE, NULL, '#2d2d2d', TRUE, NULL),
  (16, 'Chucky Ducky',     'Não apenas um brinquedo, não apenas um pato.',
       14.99, '/chuck-duck.jpg', 'Personagens', TRUE, NULL, '#2d6a4f', TRUE, 'top'),
  (17, 'Ducktor Brown',    'O pato ideal para explorar o espaço-tempo. Excelsior!',
       15.99, '/de-volta.jpg', 'Personagens', TRUE, NULL, '#e07a5f', TRUE, NULL),
  (18, 'Emily Duck',       'Um pato um tanto quanto... particular. É de virar a cabeça!',
       16.99, '/emily.jpg', 'Personagens', FALSE, NULL, '#264653', FALSE, NULL),

  -- Tech & Geek
  (6,  'Debug Duck',    'O patinho que ouve os teus problemas de código sem julgamento. Indispensável para qualquer dev.',
       14.99, '/duck.svg', 'Tech & Geek', TRUE, NULL, '#6c63ff', TRUE, NULL),
  (7,  'Terminal Duck', 'Corpo preto, bico verde, atitude de hacker. Sudo quack -rf ./bugs.',
       16.99, '/duck.svg', 'Tech & Geek', TRUE, NULL, '#1a1a2e', TRUE, NULL),
  (8,  'Pixel Duck',    'Estilo 8-bit, nostalgia garantida. Renderizado a 16 cores e totalmente pixelado.',
       18.99, '/duck.svg', 'Tech & Geek', TRUE, NULL, '#7b2d8b', TRUE, NULL),
  (9,  'Robot Duck',    'BEEP BOOP QUACK. Pato futurista pronto para a singularidade. Não faz bugs.',
       19.99, '/duck.svg', 'Tech & Geek', FALSE, NULL, '#0077b6', TRUE, NULL),
  (10, 'Git Duck',      'Comita, reverte e faz merge sem conflitos. git quack --all.',
       15.99, '/duck.svg', 'Tech & Geek', TRUE, NULL, '#f4845f', TRUE, NULL),

  -- Festividades
  (4,  'Pumpkin Duck',    'Patosuras ou travessuras? Ele vem pronto pro Halloween mais descolado da tua rua!',
       10.00, '/pumpkin.jpg', 'Festividades', FALSE, NULL, NULL, FALSE, NULL),
  (19, 'Christmas Duck',  'Feliz Natal e feliz Quack Novo! Gorro vermelho, nariz de rena e espírito natalício.',
       12.99, '/duck.svg', 'Festividades', TRUE, NULL, '#c1121f', TRUE, NULL),
  (20, 'Birthday Duck',   'Parabéns pato você! Chapéu de aniversário, confetti e a melhor atitude festiva.',
       11.99, '/duck.svg', 'Festividades', TRUE, NULL, '#f77f00', TRUE, NULL),
  (21, 'Valentine Duck',  'Asas de cupido, coração na mão e prontinho para fletchar. O pato mais romântico.',
       13.99, '/duck.svg', 'Festividades', TRUE, NULL, '#e63946', TRUE, NULL),

  -- Portugal
  (22, 'Porto Duck',      'Orgulhosamente do Porto. Azul e branco, dragão no peito. Não percas este.',
       17.99, '/duck.svg', 'Portugal', TRUE, NULL, '#003399', TRUE, NULL),
  (23, 'Fado Duck',       'Guitarra portuguesa, capa negra e saudade no olhar. O pato mais melancólico da loja.',
       19.99, '/duck.svg', 'Portugal', TRUE, NULL, '#212529', TRUE, NULL),
  (24, 'Bacalhau Duck',   'O pato mais português que existe. Edição especial — são 1001 formas de o preparar.',
       14.99, '/duck.svg', 'Portugal', TRUE, NULL, '#457b9d', TRUE, NULL),
  (25, 'Sardinha Duck',   'Junho chegou. Manjerica, arraial e sardinhas. O pato dos Santos Populares.',
       12.99, '/duck.svg', 'Portugal', TRUE, NULL, '#e9c46a', TRUE, NULL);
