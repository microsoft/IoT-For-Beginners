<template>
  <div class="card">
    <div v-for="q in questions" :key="q.id">
      <div v-if="String($route.params.id) === String(q.id)">
        <h2>{{ q.title }}</h2>
        <hr />
        <h3 v-if="complete" class="message">{{ $t("complete") }}</h3>
        <div v-else>
          <h3 v-if="error" class="error">{{ $t("error") }}</h3>
          <h2>
            {{ q.quiz[currentQuestion].questionText }}
          </h2>
          <div>
            <button
              :key="index"
              v-for="(option, index) in q.quiz[currentQuestion].answerOptions"
              @click="handleAnswerClick(option.isCorrect)"
              class="btn ans-btn"
            >
              {{ option.answerText }}
            </button>
          </div>
        </div>
      </div>
    </div>
  </div>
</template>

<script>
import messages from "@/assets/translations";

export default {
  name: "Quiz",
  data() {
    return {
      currentQuestion: 0,
      complete: false,
      error: false,
    };
  },
  computed: {
    questions() {
      return messages[this.$i18n.locale].quizzes;
    },
  },

  methods: {
    handleAnswerClick(isCorrect) {
      this.error = false;
      let nextQuestion = this.currentQuestion + 1;
      if (isCorrect == "true") {
        const quiz = this.questions.find(q => String(q.id) === String(this.$route.params.id));
        if (nextQuestion < quiz.quiz.length) {
          this.currentQuestion = nextQuestion;
        } else {
          this.complete = true;
        }
      } else {
        this.error = true;
      }
    },
  },
  watch: {
    "$route.params.id"() {
      this.currentQuestion = 0;
      this.complete = false;
      this.error = false;
    },
    "$i18n.locale"() {
      this.currentQuestion = 0;
      this.complete = false;
      this.error = false;
    },
  },
};
</script>
