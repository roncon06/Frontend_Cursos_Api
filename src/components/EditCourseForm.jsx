import React, { useState, useEffect } from 'react';
import api from '../services/api';

function EditCourseForm({ curso, onSave, onCancel }) {
  const [nome, setNome] = useState('');
  const [cargaHoraria, setCargaHoraria] = useState('');
  const [dataInicio, setDataInicio] = useState('');
  const [isSubmitting, setIsSubmitting] = useState(false);

  useEffect(() => {
    if (curso) {
      setNome(curso.nome);
      setCargaHoraria(curso.cargaHoraria.toString());
      setDataInicio(new Date(curso.dataInicio).toISOString().split('T')[0]);
    }
  }, [curso]);

  const handleSubmit = async (e) => {
    e.preventDefault();
    setIsSubmitting(true);
    
    const cursoAtualizado = {
      nome,
      cargaHoraria: Number(cargaHoraria),
      dataInicio,
    };

    try {
      await api.patch(`/curso/${curso.id}`, cursoAtualizado);
      alert('Curso atualizado com sucesso!');
      onSave(); 
    } catch (err) {
      console.error(err);
      alert('Erro ao atualizar o curso.');
    } finally {
      setIsSubmitting(false);
    }
  };

  if (!curso) return null;

  return (
    <section className="section">
      <h2 className="section-title">Editando Curso: {curso.nome}</h2>
      <form onSubmit={handleSubmit}>
        <div className="form-group">
          <label htmlFor="edit-nome">Nome do Curso</label>
          <input type="text" id="edit-nome" value={nome} onChange={(e) => setNome(e.target.value)} required />
        </div>
        <div className="form-group">
          <label htmlFor="edit-cargaHoraria">Carga Horária (horas)</label>
          <input type="number" id="edit-cargaHoraria" value={cargaHoraria} onChange={(e) => setCargaHoraria(e.target.value)} required />
        </div>
        <div className="form-group">
          <label htmlFor="edit-dataInicio">Data de Início</label>
          <input type="date" id="edit-dataInicio" value={dataInicio} onChange={(e) => setDataInicio(e.target.value)} required />
        </div>
        <div className="form-actions">
          <button type="submit" className="submit-btn" disabled={isSubmitting}>
            {isSubmitting ? 'Salvando...' : 'Salvar Alterações'}
          </button>
          <button type="button" onClick={onCancel} className="cancel-btn">
            Cancelar
          </button>
        </div>
      </form>
    </section>
  );
}

export default EditCourseForm;