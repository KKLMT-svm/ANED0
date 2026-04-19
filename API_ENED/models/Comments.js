const commentSchema = new mongoose.Schema({
  conteudo: {
    type: String,
    required: true,
    maxlength: 1000
  },
  usuario: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'User',
    required: true
  },
  video: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'Video',
    required: true
  },
  parentComment: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'Comment', // Para respostas a comentários
    default: null
  },
  status: {
    type: String,
    enum: ['pendente', 'aprovado', 'rejeitado', 'spam'],
    default: 'aprovado' // Alunos terão comentários pendentes se desejar moderação
  },
  likes: [{
    type: mongoose.Schema.Types.ObjectId,
    ref: 'User'
  }],
  moderadoPor: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'User'
  },
  dataModeracao: Date
}, {
  timestamps: true
});

// Middleware para atualizar contagem de comentários no vídeo
commentSchema.post('save', async function() {
  const Video = mongoose.model('Video');
  await Video.findByIdAndUpdate(this.video, {
    $inc: { 'estatisticas.comentarios': 1 }
  });
});

module.exports = mongoose.model('Comment', commentSchema);