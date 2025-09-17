import React, { useState } from 'react';


function CourseCard({ curso, onEdit, onAddDisciplina, onRemoveDisciplina, onDelete }) {
  const [novaDisciplina, setNovaDisciplina] = useState('');

  const handleAddSubmit = (e) => {
    e.preventDefault();
    if (!novaDisciplina.trim()) {
      alert('O nome da disciplina не pode ser vazio.');
      return;
    }
   
    onAddDisciplina(curso.id, novaDisciplina);
    setNovaDisciplina(''); 
  };

  
  const handleRemoveClick = (disciplinaId) => {
    if (window.confirm('Tem certeza que deseja remover esta disciplina?')) {
      onRemoveDisciplina(curso.id, disciplinaId);
    }
  };

  return (
    <div className="course-card">
      <h3>{curso.nome}</h3>
      <p><strong>Carga Horária:</strong> {curso.cargaHoraria} horas</p>
      <p><strong>Início:</strong> {new Date(curso.dataInicio).toLocaleDateString()}</p>
      
      <div className="card-actions">
        <button onClick={() => onEdit(curso)} className="edit-btn">
          Editar Curso
        </button>
        <button onClick={() => onDelete(curso.id)} className="delete-btn">
          Deletar Curso
        </button>
      </div>

      <div className="disciplines-list">
        <h4>Disciplinas</h4>
        <ul>
          {curso.disciplinas.map(d => (
            <li key={d.id}>
              <span>{d.nome}</span>
              <button onClick={() => handleRemoveClick(d.id)} className="remove-btn">
                Remover
              </button>
            </li>
          ))}
        </ul>
        <form onSubmit={handleAddSubmit} className="add-discipline-form">
          <input
            type="text"
            placeholder="Nova disciplina"
            value={novaDisciplina}
            onChange={(e) => setNovaDisciplina(e.target.value)}
          />
          <button type="submit">Adicionar</button>
        </form>
      </div>
    </div>
  );
}

export default CourseCard;