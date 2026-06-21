-- Enable UTF-8 for Kannada support (already default in PostgreSQL)

-- Movies table
CREATE TABLE movies (
    id          SERIAL PRIMARY KEY,
    name        VARCHAR(255) NOT NULL,
    name_kn     VARCHAR(255),              -- ಕನ್ನಡ name
    year        INTEGER,
    language    VARCHAR(50) DEFAULT 'Kannada',
    director    VARCHAR(255)
);

-- People table (singers, lyricists, musicians, producers)
CREATE TABLE people (
    id          SERIAL PRIMARY KEY,
    name        VARCHAR(255) NOT NULL,
    name_kn     VARCHAR(255)               -- ಕನ್ನಡ name
);

-- Songs table
CREATE TABLE songs (
    id          SERIAL PRIMARY KEY,
    movie_id    INTEGER REFERENCES movies(id),
    title       VARCHAR(255) NOT NULL,
    title_kn    VARCHAR(255),              -- ಕನ್ನಡ title
    year        INTEGER
);

-- Lyrics table (one row per language per song)
CREATE TABLE lyrics (
    id          SERIAL PRIMARY KEY,
    song_id     INTEGER REFERENCES songs(id) ON DELETE CASCADE,
    language    VARCHAR(10) NOT NULL,      -- 'kn' or 'en'
    content     TEXT NOT NULL
);

-- Song-People relationship (who did what on each song)
CREATE TABLE song_people (
    song_id     INTEGER REFERENCES songs(id) ON DELETE CASCADE,
    person_id   INTEGER REFERENCES people(id),
    role        VARCHAR(50) NOT NULL,      -- 'singer', 'lyricist', 'musician', 'producer'
    PRIMARY KEY (song_id, person_id, role)
);

-- Movie-People relationship (actors, director, producer, etc.)
CREATE TABLE movie_people (
    movie_id    INTEGER REFERENCES movies(id) ON DELETE CASCADE,
    person_id   INTEGER REFERENCES people(id),
    role        VARCHAR(50) NOT NULL,       -- 'actor', 'actress', 'director', 'producer'
    character   VARCHAR(255),               -- character name they played
    is_lead     BOOLEAN DEFAULT FALSE,      -- is this a lead role?
    PRIMARY KEY (movie_id, person_id, role)
);


-- Indexes
CREATE INDEX idx_lyrics_song    ON lyrics(song_id);
CREATE INDEX idx_lyrics_lang    ON lyrics(language);
CREATE INDEX idx_song_movie     ON songs(movie_id);
CREATE INDEX idx_song_people    ON song_people(song_id);
CREATE INDEX idx_movie_people   ON movie_people(movie_id);
CREATE INDEX idx_lyrics_fts     ON lyrics USING GIN (to_tsvector('simple', content));
-- Sample data
INSERT INTO movies (name, name_kn, year, language, director)
VALUES ('Mungaru Male', 'ಮುಂಗಾರು ಮಳೆ', 2006, 'Kannada', 'Rajendra Singh Babu');

INSERT INTO people (name, name_kn) VALUES
    ('Ganesh', 'ಗಣೇಶ್'),
    ('Pooja Gandhi', 'ಪೂಜಾ ಗಾಂಧಿ'),
    ('Rajendra Singh Babu', NULL),
    ('Mano Murthy', 'ಮನೋ ಮೂರ್ತಿ'),
    ('Sonu Nigam', 'ಸೋನು ನಿಗಮ್'),
    ('Shreya Ghoshal', 'ಶ್ರೇಯಾ ಘೋಷಾಲ್');

-- Actors in the movie
INSERT INTO movie_people (movie_id, person_id, role, character, is_lead) VALUES
    (1, 1, 'actor',    'Preetham',  TRUE),   -- Ganesh as lead actor
    (1, 2, 'actress',  'Nandini',   TRUE),   -- Pooja Gandhi as lead actress
    (1, 3, 'director', NULL,        FALSE),  -- Rajendra Singh Babu as director
    (1, 4, 'musician', NULL,        FALSE);  -- Mano Murthy as musician

-- Songs
INSERT INTO songs (movie_id, title, title_kn)
VALUES (1, 'Jotheyali', 'ಜೊತೆಯಲಿ');

-- Who sang this song
INSERT INTO song_people (song_id, person_id, role) VALUES
    (1, 5, 'singer'),   -- Sonu Nigam
    (1, 6, 'singer');   -- Shreya Ghoshal


-- Lyrics
INSERT INTO lyrics (song_id, language, content) VALUES
    (1, 'kn', 'ಜೊತೆಯಲಿ ಜೊತೆಯಲಿ ನಡೆಯೋಣ...'),
    (1, 'en', 'Let us walk together, side by side...');