import React from 'react';
import CourseCard from './CourseCard';

function CourseList({ cursos, onEdit, onAddDisciplina, onRemoveDisciplina, onDelete }) {
  if (!cursos || cursos.length === 0) {
    return <p>Nenhum curso para exibir.</p>;
  }

  return (
    <div>
      {cursos.map(curso => (
        <CourseCard
          key={curso.id}
          curso={curso}
          onEdit={onEdit}
          onAddDisciplina={onAddDisciplina}
          onRemoveDisciplina={onRemoveDisciplina}
          onDelete={onDelete} 
        />
      ))}
    </div>
  );
}

export default CourseList;