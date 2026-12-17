import styles from './ChallengesHistoryPage.module.css'

// Desafios já feitos. Por enquanto só um aviso; a lista vem na próxima etapa
// Défis déjà faits. Pour l'instant juste un message ; la liste arrive à la prochaine étape
function ChallengesHistoryPage() {
  return (
    <section className={styles.page}>
      <h1>Mes défis</h1>
      <p>Bientôt ici : la liste des défis que tu as déjà faits.</p>
    </section>
  )
}

export default ChallengesHistoryPage
