// BarDawg Trivia — built-in offline question pack.
//
// Used when Open Trivia DB can't be reached (bar wifi), or when the host picks
// "Offline pack" on purpose. Every question here was written for this repo and
// is released under CC0 — no third-party question text. Same shape as an Open
// Trivia DB result so the game loop treats both sources identically.
//
// Rules for adding questions (enforced by test/offline-pack.test.js):
//   - exactly 3 incorrect answers, none equal to the correct one
//   - no duplicate question text
//   - plain text, no HTML entities
(function (root) {
    'use strict';

    var PACK = [
        // Geography
        { category: 'Geography', question: 'What is the capital of Australia?', correct_answer: 'Canberra', incorrect_answers: ['Sydney', 'Melbourne', 'Perth'] },
        { category: 'Geography', question: 'Which river flows through Cairo?', correct_answer: 'The Nile', incorrect_answers: ['The Tigris', 'The Congo', 'The Euphrates'] },
        { category: 'Geography', question: 'What is the largest ocean on Earth?', correct_answer: 'Pacific', incorrect_answers: ['Atlantic', 'Indian', 'Arctic'] },
        { category: 'Geography', question: 'Which US state has the most coastline?', correct_answer: 'Alaska', incorrect_answers: ['Florida', 'California', 'Hawaii'] },
        { category: 'Geography', question: 'What is the capital of Canada?', correct_answer: 'Ottawa', incorrect_answers: ['Toronto', 'Montreal', 'Vancouver'] },
        { category: 'Geography', question: 'Mount Kilimanjaro is in which country?', correct_answer: 'Tanzania', incorrect_answers: ['Kenya', 'Uganda', 'Ethiopia'] },
        { category: 'Geography', question: 'Which country has the largest land area?', correct_answer: 'Russia', incorrect_answers: ['Canada', 'China', 'United States'] },
        { category: 'Geography', question: 'Which of these US states does NOT border Canada?', correct_answer: 'Oregon', incorrect_answers: ['Montana', 'Maine', 'Minnesota'] },
        { category: 'Geography', question: 'What is the smallest country in the world by area?', correct_answer: 'Vatican City', incorrect_answers: ['Monaco', 'San Marino', 'Liechtenstein'] },
        { category: 'Geography', question: 'Which desert covers much of northern Africa?', correct_answer: 'Sahara', incorrect_answers: ['Gobi', 'Kalahari', 'Atacama'] },

        // Science
        { category: 'Science', question: 'What is the chemical symbol for gold?', correct_answer: 'Au', incorrect_answers: ['Ag', 'Gd', 'Go'] },
        { category: 'Science', question: 'Which planet is known as the Red Planet?', correct_answer: 'Mars', incorrect_answers: ['Jupiter', 'Venus', 'Mercury'] },
        { category: 'Science', question: 'How many bones are in the typical adult human body?', correct_answer: '206', incorrect_answers: ['186', '212', '250'] },
        { category: 'Science', question: 'What gas do plants absorb from the air for photosynthesis?', correct_answer: 'Carbon dioxide', incorrect_answers: ['Oxygen', 'Nitrogen', 'Hydrogen'] },
        { category: 'Science', question: 'What is the largest planet in our solar system?', correct_answer: 'Jupiter', incorrect_answers: ['Saturn', 'Neptune', 'Uranus'] },
        { category: 'Science', question: 'At sea level, water boils at what temperature in Fahrenheit?', correct_answer: '212', incorrect_answers: ['200', '180', '232'] },
        { category: 'Science', question: 'What is the hardest natural substance?', correct_answer: 'Diamond', incorrect_answers: ['Quartz', 'Granite', 'Titanium'] },
        { category: 'Science', question: 'Which organ in the human body produces insulin?', correct_answer: 'Pancreas', incorrect_answers: ['Liver', 'Kidney', 'Spleen'] },
        { category: 'Science', question: 'What is the most abundant gas in Earth\'s atmosphere?', correct_answer: 'Nitrogen', incorrect_answers: ['Oxygen', 'Carbon dioxide', 'Argon'] },
        { category: 'Science', question: 'What is H2O more commonly called?', correct_answer: 'Water', incorrect_answers: ['Hydrogen peroxide', 'Salt', 'Ammonia'] },

        // History
        { category: 'History', question: 'In what year did the Apollo 11 crew first land on the Moon?', correct_answer: '1969', incorrect_answers: ['1965', '1972', '1959'] },
        { category: 'History', question: 'Who was the first President of the United States?', correct_answer: 'George Washington', incorrect_answers: ['John Adams', 'Thomas Jefferson', 'Benjamin Franklin'] },
        { category: 'History', question: 'The Berlin Wall fell in which year?', correct_answer: '1989', incorrect_answers: ['1991', '1985', '1979'] },
        { category: 'History', question: 'Which ancient civilization built Machu Picchu?', correct_answer: 'The Inca', incorrect_answers: ['The Maya', 'The Aztec', 'The Olmec'] },
        { category: 'History', question: 'The Titanic sank on its maiden voyage in which year?', correct_answer: '1912', incorrect_answers: ['1905', '1915', '1921'] },
        { category: 'History', question: 'Who wrote the US Declaration of Independence\'s first draft?', correct_answer: 'Thomas Jefferson', incorrect_answers: ['James Madison', 'John Hancock', 'Alexander Hamilton'] },
        { category: 'History', question: 'Which empire was ruled by Julius Caesar\'s adopted heir Augustus?', correct_answer: 'Roman', incorrect_answers: ['Greek', 'Persian', 'Ottoman'] },
        { category: 'History', question: 'In which country did the Industrial Revolution begin?', correct_answer: 'Great Britain', incorrect_answers: ['France', 'Germany', 'United States'] },
        { category: 'History', question: 'Who was the first woman to win a Nobel Prize?', correct_answer: 'Marie Curie', incorrect_answers: ['Rosalind Franklin', 'Ada Lovelace', 'Florence Nightingale'] },
        { category: 'History', question: 'World War II ended in which year?', correct_answer: '1945', incorrect_answers: ['1944', '1946', '1939'] },

        // Sports
        { category: 'Sports', question: 'How many players does a soccer team have on the field at once?', correct_answer: '11', incorrect_answers: ['10', '9', '12'] },
        { category: 'Sports', question: 'In bowling, what is it called when you knock down all ten pins with your first ball?', correct_answer: 'A strike', incorrect_answers: ['A spare', 'A turkey', 'A split'] },
        { category: 'Sports', question: 'How many points is a touchdown worth in American football, before the extra point?', correct_answer: '6', incorrect_answers: ['7', '3', '5'] },
        { category: 'Sports', question: 'Which sport uses the terms "love", "deuce" and "advantage"?', correct_answer: 'Tennis', incorrect_answers: ['Badminton', 'Squash', 'Volleyball'] },
        { category: 'Sports', question: 'How many holes are played in a standard round of golf?', correct_answer: '18', incorrect_answers: ['9', '12', '24'] },
        { category: 'Sports', question: 'What is the highest possible score in a single game of ten-pin bowling?', correct_answer: '300', incorrect_answers: ['250', '270', '360'] },
        { category: 'Sports', question: 'In baseball, how many strikes make an out?', correct_answer: '3', incorrect_answers: ['2', '4', '5'] },
        { category: 'Sports', question: 'How long is a marathon, to the nearest mile?', correct_answer: '26 miles', incorrect_answers: ['20 miles', '24 miles', '30 miles'] },

        // Food and drink
        { category: 'Food and Drink', question: 'Guacamole is mainly made from which fruit?', correct_answer: 'Avocado', incorrect_answers: ['Lime', 'Tomatillo', 'Green pepper'] },
        { category: 'Food and Drink', question: 'Which grain is the main ingredient in traditional Japanese sake?', correct_answer: 'Rice', incorrect_answers: ['Barley', 'Wheat', 'Corn'] },
        { category: 'Food and Drink', question: 'Hops are a key ingredient in which drink?', correct_answer: 'Beer', incorrect_answers: ['Wine', 'Whiskey', 'Cider'] },
        { category: 'Food and Drink', question: 'Which spirit is a margarita traditionally made with?', correct_answer: 'Tequila', incorrect_answers: ['Rum', 'Vodka', 'Gin'] },
        { category: 'Food and Drink', question: 'Parmesan cheese originally comes from which country?', correct_answer: 'Italy', incorrect_answers: ['France', 'Switzerland', 'Spain'] },
        { category: 'Food and Drink', question: 'What is the main ingredient in hummus?', correct_answer: 'Chickpeas', incorrect_answers: ['Lentils', 'Black beans', 'Peas'] },
        { category: 'Food and Drink', question: 'Which nut is used to make marzipan?', correct_answer: 'Almond', incorrect_answers: ['Walnut', 'Cashew', 'Hazelnut'] },
        { category: 'Food and Drink', question: 'Bourbon whiskey must be made from a mash that is mostly which grain?', correct_answer: 'Corn', incorrect_answers: ['Rye', 'Barley', 'Wheat'] },

        // Arts, words and general knowledge
        { category: 'General Knowledge', question: 'How many sides does a hexagon have?', correct_answer: '6', incorrect_answers: ['5', '7', '8'] },
        { category: 'General Knowledge', question: 'How many minutes are in a full day?', correct_answer: '1,440', incorrect_answers: ['1,200', '1,600', '2,400'] },
        { category: 'General Knowledge', question: 'Which instrument has 88 keys in its standard modern form?', correct_answer: 'Piano', incorrect_answers: ['Organ', 'Accordion', 'Harpsichord'] },
        { category: 'General Knowledge', question: 'Who painted the Mona Lisa?', correct_answer: 'Leonardo da Vinci', incorrect_answers: ['Michelangelo', 'Raphael', 'Vincent van Gogh'] },
        { category: 'General Knowledge', question: 'Who wrote the play Romeo and Juliet?', correct_answer: 'William Shakespeare', incorrect_answers: ['Christopher Marlowe', 'Charles Dickens', 'Geoffrey Chaucer'] },
        { category: 'General Knowledge', question: 'What is the Roman numeral for 50?', correct_answer: 'L', incorrect_answers: ['C', 'D', 'X'] },
        { category: 'General Knowledge', question: 'How many years are in a century?', correct_answer: '100', incorrect_answers: ['10', '50', '1,000'] },
        { category: 'General Knowledge', question: 'Which color do you get by mixing blue and yellow paint?', correct_answer: 'Green', incorrect_answers: ['Purple', 'Orange', 'Brown'] },
        { category: 'General Knowledge', question: 'In a standard deck of playing cards, how many cards are there without jokers?', correct_answer: '52', incorrect_answers: ['48', '54', '56'] },
        { category: 'General Knowledge', question: 'What is the freezing point of water in Celsius?', correct_answer: '0', incorrect_answers: ['32', '-10', '4'] },
        { category: 'General Knowledge', question: 'How many continents are there in the most common count?', correct_answer: '7', incorrect_answers: ['5', '6', '8'] },
        { category: 'General Knowledge', question: 'Which language has the most native speakers worldwide?', correct_answer: 'Mandarin Chinese', incorrect_answers: ['English', 'Spanish', 'Hindi'] }
    ];

    // Pick `count` questions, preferring ones not in `usedSet` (a plain object
    // keyed by question text). When the unused pool runs dry the used list is
    // ignored, so a long night never dead-ends — it just starts repeating.
    function pickRound(count, usedSet) {
        var used = usedSet || {};
        var fresh = PACK.filter(function (q) { return !used[q.question]; });
        var pool = fresh.length >= count ? fresh : PACK.slice();
        var copy = pool.slice();
        for (var i = copy.length - 1; i > 0; i--) {
            var j = Math.floor(Math.random() * (i + 1));
            var tmp = copy[i];
            copy[i] = copy[j];
            copy[j] = tmp;
        }
        return copy.slice(0, Math.min(count, copy.length));
    }

    var api = { questions: PACK, pickRound: pickRound };
    if (typeof module !== 'undefined' && module.exports) {
        module.exports = api;
    } else {
        root.BarDawgOfflinePack = api;
    }
})(typeof window !== 'undefined' ? window : this);
