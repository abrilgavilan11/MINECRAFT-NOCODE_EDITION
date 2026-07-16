

const validateAddFavorite = (body) => {
  const errors = [];

  if (!body || Object.keys(body).length === 0) {
    errors.push({ field: "body", message: "El cuerpo de la solicitud no puede estar vacío." });
    return errors;
  }

  const validTypes = ["mob", "item"];
  if (!body.entityType || typeof body.entityType !== "string") {
    errors.push({ field: "entityType", message: "El tipo de entidad (entityType) es obligatorio." });
  } else if (!validTypes.includes(body.entityType.toLowerCase())) {
    errors.push({ field: "entityType", message: "El tipo de entidad debe ser 'mob' o 'item'." });
  }

  return errors;
};

module.exports = {
  validateAddFavorite
};