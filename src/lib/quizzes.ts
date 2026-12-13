// Все викторины, тесты и пробные экзамены — только через getQuizzes(): сборные тесты (поле from, D47)
// получают здесь вопросы своих источников. Прямой getCollection('quizzes') на страницах не использовать.
import { getCollection } from 'astro:content';
import { resolveQuizFrom } from './quizFrom';

export const getQuizzes = async () => resolveQuizFrom(await getCollection('quizzes'));
