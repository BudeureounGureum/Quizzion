package group4.quizzion.model;

import group4.quizzion.repo.QuestionRepo;
import group4.quizzion.repo.QuestionSetRepo;
import group4.quizzion.repo.TagRepo;
import group4.quizzion.repo.UserRepo;
import org.springframework.boot.CommandLineRunner;
import org.springframework.context.annotation.Bean;
import org.springframework.context.annotation.Configuration;

import java.util.List;

@Configuration
public class DataInitialiser {

    @Bean
    CommandLineRunner initDatabase(UserRepo userRepository, TagRepo tagRepository, QuestionRepo questionRepository, QuestionSetRepo questionSetRepository) {
        return args -> {
            List<User> users = List.of(
                    new User("JohnDoe", "1234", "abc@mail.com"),
                    new User("BudeureounGureum", "I<3Korea", "poelover@protonmail.com"),
                    new User("Dark_Vador_66", "301st2theTop", "anakin.skywalker@jedi.com"),
                    new User("Garfield", "KilogramLasagni", "luna.l)"),
                    new User("FrodoBaggins", "1Ring2RuleThemAll!", "fbaggins@shire.com"),
                    new User("StéphaneBern", "MonaLisa", "stephane@histoire.com")
            );
            users = userRepository.saveAll(users);

            List<Tag> tags = List.of(
                    new Tag("Scolaire"),
                    new Tag("Divertissement"),
                    new Tag("Science"),
                    new Tag("Mathématiques"),
                    new Tag("Histoire"),
                    new Tag("Géographie"),
                    new Tag("Litérature"),
                    new Tag("Art"),
                    new Tag("Musique"),
                    new Tag("Sport"),
                    new Tag("Technologie"),
                    new Tag("Cinéma"),
                    new Tag("Culture Générale")
            );
            tags = tagRepository.saveAll(tags);


            var set1 = new QuestionSet("Les capitales du monde", "", true, 20L, users.getFirst());
            set1.addTag(tags.getFirst());
            set1.addTag(tags.get(1));
            set1.addTag(tags.get(5));
            set1.addTag(tags.get(12));
            var questions1 = List.of(
                    new Question(QuestionType.TEXT, "Quelle est la capitale de la France ?", "Paris", set1),
                    new Question(QuestionType.TEXT, "Quelle est la capitale de l'Allemagne ?", "Berlin", set1),
                    new Question(QuestionType.TEXT, "Quelle est la capitale de l'Italie ?", "Rome", set1),
                    new Question(QuestionType.TEXT, "Quelle est la capitale du Burkina Faso ?", "Ouagadougou", set1)
            );
            set1.getQuestions().addAll(questions1);
            set1.addUserSave(users.getFirst());
            set1.addUserSave(users.get(1));
            set1 = questionSetRepository.save(set1);
            questionRepository.saveAll(questions1);


            var set2 = new QuestionSet("Les planètes du système solaire", "", true, 69L, users.get(1));
            set2.addTag(tags.getFirst());
            set2.addTag(tags.get(1));
            set2.addTag(tags.get(2));
            set2.addTag(tags.get(12));
            set2.addUserSave(users.getFirst());
            set2.addUserSave(users.get(3));
            var questions2 = List.of(
                    new Question(QuestionType.TEXT, "Quelle est la planète la plus proche du Soleil ?", "Mercure", set2),
                    new Question(QuestionType.TEXT, "Quelle est la plus grosse planète du système solaire ?", "Jupiter", set2),
                    new Question(QuestionType.TEXT, "Quelle est la seule planète du système solaire qui ne tourne pas sur elle-même dans le même sens que les autres ?", "Vénus", set2),
                    new Question(QuestionType.TEXT, "Quelle planète du système solaire est connu pour ses satellites naturels Phobos et Déimos ?", "Mars", set2)
            );
            set2.getQuestions().addAll(questions2);
            set2 = questionSetRepository.save(set2);
            questionRepository.saveAll(questions2);

            var set3 = new QuestionSet("Culture générale de la programmation", "", true, 16L, users.get(1));
            set3.addTag(tags.get(1));
            set3.addTag(tags.get(10));
            set3.addTag(tags.get(12));
            set3.addUserSave(users.getFirst());
            set3.addUserSave(users.get(4));
            var questions3 = List.of(
                    new Question(QuestionType.TEXT, "Que signifie 'HTML' ?", "HyperText Markup Language", set3),
                    new Question(QuestionType.TEXT, "Quel langage est principalement utilisé pour le développement d'applications Android ?", "Java", set3),
                    new Question(QuestionType.TEXT, "Que signifie 'CSS' ?", "Cascading Style Sheets", set3),
                    new Question(QuestionType.TEXT, "Quel langage de programmation est connu pour sa simplicité et sa lisibilité ?", "Python", set3)
            );
            set3.getQuestions().addAll(questions3);
            set3 = questionSetRepository.save(set3);
            questionRepository.saveAll(questions3);

            var set4 = new QuestionSet("Quiz Disney", "", true, 144L, users.get(3));
            set4.addTag(tags.get(1));
            set4.addTag(tags.get(11));
            set4.getUsersSave().addAll(users);
            var questions4 = List.of(
                    new Question(QuestionType.TEXT, "Quel est le nom du Roi dans 'Le Roi Lion' ?", "Mufasa", set4),
                    new Question(QuestionType.TEXT, "Dans quel film Disney trouve-t-on le personnage de 'Ariel' ?", "La Petite Sirène", set4),
                    new Question(QuestionType.TEXT, "Quel est le nom de la fée dans 'Peter Pan' ?", "Clochette", set4),
                    new Question(QuestionType.TEXT, "Quel est le nom du jouet cowboy dans 'Toy Story' ?", "Woody", set4),
                    new Question(QuestionType.TEXT, "Quel est le premier long métrage des studios Disney, et en quelle année est-il sortie ?", "Blanche-Neige et les Sept Nains, en 1937", set4),
                    new Question(QuestionType.TEXT, "Quelle mythique saga de films a été racheté par Disney en 2012, et pour quel montant ?", "Star Wars pour 4,05 milliards de dollars 😞", set4)
            );
            set4.getQuestions().addAll(questions4);
            set4 = questionSetRepository.save(set4);
            questionRepository.saveAll(questions4);

            var set5 = new QuestionSet("Culture générale musicale", "", true, 72L, users.get(4));
            set5.addTag(tags.get(1));
            set5.addTag(tags.get(7));
            set5.addTag(tags.get(8));
            set5.addTag(tags.get(12));
            set5.addUserSave(users.getFirst());
            set5.addUserSave(users.get(2));
            set5.addUserSave(users.get(3));
            var questions5 = List.of(
                    new Question(QuestionType.TEXT, "Quel artiste est connu comme le 'Roi de la Pop' ?", "Michael Jackson", set5),
                    new Question(QuestionType.TEXT, "Quel groupe a sorti l'album 'Abbey Road' en 1969 ?", "The Beatles", set5),
                    new Question(QuestionType.TEXT, "Quel compositeur est célèbre pour ses symphonies et son 'Ode à la Joie' ?", "Ludwig van Beethoven", set5),
                    new Question(QuestionType.TEXT, "Qui chante 'Happy', la bande original de 'Moi, Moche et Méchant 2' ?", "Pharell Williams", set5),
                    new Question(QuestionType.TEXT, "Quel compositeur est connu pour avoir réalisé les bandes originales de 'Jurassic Park', 'Les Dents de la mer', ou encore 'Star Wars' ?", "John Williams", set5)
            );
            set5.getQuestions().addAll(questions5);
            set5 = questionSetRepository.save(set5);
            questionRepository.saveAll(questions5);

            var set6 = new QuestionSet("Set test vide", "", true, 1L, users.getFirst());
            questionSetRepository.save(set6);

            var set7 = new QuestionSet("Capitales du monde", "geographie-capitale.pdf", true, 148L, users.get(5));
            set5.addTag(tags.get(6));
            set5.addTag(tags.get(12));
            set5.getUsersSave().addAll(users);
            var questions7 = List.of(
                    new Question(QuestionType.IMAGE, "Quelle est la capitale de la France ?", "Paris", set7),
                    new Question(QuestionType.TEXT, "Quelle est la capitale de l'Italie ?", "Rome", set7),
                    new Question(QuestionType.TEXT, "Quelle est la capitale de l'Australie ?", "Canberra", set7),
                    new Question(QuestionType.TEXT, "Quelle est la capitale du Japon ?", "Tokyo", set7),
                    new Question(QuestionType.TEXT, "Quelle est la capitale du Brésil ?", "Brasília", set7),
                    new Question(QuestionType.TEXT, "Quelle est la capitale de l'Allemagne ?", "Berlin", set7),
                    new Question(QuestionType.TEXT, "Quelle est la capitale de l'Inde ?", "New Delhi", set7),
                    new Question(QuestionType.TEXT, "Quelle est la capitale de l'Égypte ?", "Le Caire", set7),
                    new Question(QuestionType.TEXT, "Quelle est la capitale du Canada ?", "Ottawa", set7),
                    new Question(QuestionType.TEXT, "Quelle est la capitale de l'Afrique du Sud ?", "Pretoria", set7),
                    new Question(QuestionType.TEXT, "Quelle est la capitale de la Russie ?", "Moscou", set7),
                    new Question(QuestionType.TEXT, "Quelle est la capitale de la Chine ?", "Pékin", set7)
            );
            set7.getQuestions().addAll(questions7);
            set7 = questionSetRepository.save(set7);
            questionRepository.saveAll(questions7);
        };
    }
}