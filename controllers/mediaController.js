const asyncHandler = require('express-async-handler');
const Media = require('../models/mediaModel');

// @desc    Obtener todo el contenido del usuario
// @route   GET /api/media
// @access  Private
const obtenerMedia = asyncHandler(async (req, res) => {
  // Filtros opcionales por tipo y estado
  const filtro = { usuario: req.usuario._id };

  if (req.query.tipo) filtro.tipo = req.query.tipo;
  if (req.query.estado) filtro.estado = req.query.estado;

  const media = await Media.find(filtro).sort({ createdAt: -1 });
  res.json(media);
});

// @desc    Obtener un contenido por ID
// @route   GET /api/media/:id
// @access  Private
const obtenerMediaPorId = asyncHandler(async (req, res) => {
  const media = await Media.findById(req.params.id);

  if (!media) {
    res.status(404);
    throw new Error('Contenido no encontrado');
  }

  // Verificar que el contenido pertenece al usuario
  if (media.usuario.toString() !== req.usuario._id.toString()) {
    res.status(403);
    throw new Error('No autorizado para ver este contenido');
  }

  res.json(media);
});

// @desc    Crear nuevo contenido
// @route   POST /api/media
// @access  Private
const crearMedia = asyncHandler(async (req, res) => {
  const { titulo, tipo, estado, notas } = req.body;

  if (!titulo || !tipo || !estado) {
    res.status(400);
    throw new Error('Título, tipo y estado son obligatorios');
  }

  const media = await Media.create({
    usuario: req.usuario._id,
    titulo,
    tipo,
    estado,
    notas: notas || '',
  });

  res.status(201).json(media);
});

// @desc    Actualizar contenido
// @route   PUT /api/media/:id
// @access  Private
const actualizarMedia = asyncHandler(async (req, res) => {
  const media = await Media.findById(req.params.id);

  if (!media) {
    res.status(404);
    throw new Error('Contenido no encontrado');
  }

  if (media.usuario.toString() !== req.usuario._id.toString()) {
    res.status(403);
    throw new Error('No autorizado para editar este contenido');
  }

  const mediaActualizada = await Media.findByIdAndUpdate(
    req.params.id,
    req.body,
    { new: true, runValidators: true }
  );

  res.json(mediaActualizada);
});

// @desc    Eliminar contenido
// @route   DELETE /api/media/:id
// @access  Private
const eliminarMedia = asyncHandler(async (req, res) => {
  const media = await Media.findById(req.params.id);

  if (!media) {
    res.status(404);
    throw new Error('Contenido no encontrado');
  }

  if (media.usuario.toString() !== req.usuario._id.toString()) {
    res.status(403);
    throw new Error('No autorizado para eliminar este contenido');
  }

  await media.deleteOne();
  res.json({ mensaje: 'Contenido eliminado exitosamente' });
});

module.exports = {
  obtenerMedia,
  obtenerMediaPorId,
  crearMedia,
  actualizarMedia,
  eliminarMedia,
};
