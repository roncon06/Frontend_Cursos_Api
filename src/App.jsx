import { useState, useEffect } from 'react';
import api from './services/api';
import CourseList from './components/CourseList';
import EditCourseForm from './components/EditCourseForm';
import './App.css';

function App() {
  const [cursos, setCursos] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  const [view, setView] = useState('list'); 
  const [selectedCourse, setSelectedCourse] = useState(null);
  const [searchId, setSearchId] = useState('');

  const [nome, setNome] = useState('');
  const [cargaHoraria, setCargaHoraria] = useState('');
  const [dataInicio, setDataInicio] = useState('');
  const [disciplinasStr, setDisciplinasStr] = useState('');
  const [isSubmitting, setIsSubmitting] = useState(false);

  const fetchCursos = async () => {
    try {
      setLoading(true);
      const response = await api.get('/curso');
      setCursos(response.data);
      setError(null);
    } catch (err) {
      setError('Não foi possível carregar os cursos. A API está rodando?');
      console.error(err);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchCursos();
  }, []);

  const handleCreateSubmit = async (e) => {
    e.preventDefault();
    setIsSubmitting(true);
    setError(null);

    const disciplinasArray = disciplinasStr
      .split(',')
      .map(nome => nome.trim())
      .filter(nome => nome)
      .map(nome => ({ nome }));

    if (disciplinasArray.length === 0) {
      alert('Por favor, adicione pelo menos uma disciplina.');
      setIsSubmitting(false);
      return;
    }

    const novoCurso = { nome, cargaHoraria: Number(cargaHoraria), dataInicio, disciplinas: disciplinasArray };

    try {
      await api.post('/curso', novoCurso);
      setNome('');
      setCargaHoraria('');
      setDataInicio('');
      setDisciplinasStr('');
      fetchCursos();
    } catch (err) {
      const errorMsg = err.response?.data?.message ? JSON.stringify(err.response.data.message) : 'Verifique os dados e tente novamente.';
      setError(`Erro ao criar curso: ${errorMsg}`);
      console.error(err);
    } finally {
      setIsSubmitting(false);
    }
  };

  const handleSearch = async () => {
    if (!searchId) {
      alert('Por favor, insira um ID para buscar.');
      return;
    }
    try {
      setLoading(true);
      const response = await api.get(`/curso/${searchId}`);
      setSelectedCourse(response.data);
      setView('single');
      setError(null);
    } catch (err) {
      setError(`Curso com ID ${searchId} não encontrado.`);
      console.error(err);
    } finally {
      setLoading(false);
    }
  };

  const handleShowAll = () => {
    setView('list');
    setSelectedCourse(null);
    setSearchId('');
    setError(null);
    fetchCursos();
  };

  const handleEdit = (curso) => {
    setSelectedCourse(curso);
    setView('edit');
  };

  const handleSaveEdit = () => {
    setView('list');
    setSelectedCourse(null);
    fetchCursos();
  };
  
  const handleAddDisciplina = async (cursoId, nomeDisciplina) => {
    try {
      await api.post(`/curso/${cursoId}/disciplina`, { nome: nomeDisciplina });
      if (view === 'single' && selectedCourse.id === cursoId) {
        const response = await api.get(`/cursos/${cursoId}`);
        setSelectedCourse(response.data);
      } else {
        fetchCursos();
      }
    } catch (err) {
      console.error(err);
      alert('Erro ao adicionar a disciplina.');
    }
  };

  const handleRemoveDisciplina = async (cursoId, disciplinaId) => {
    try {
      await api.delete(`/curso/${cursoId}/disciplina/${disciplinaId}`);
      if (view === 'single' && selectedCourse.id === cursoId) {
        const response = await api.get(`/curso/${cursoId}`);
        setSelectedCourse(response.data);
      } else {
        fetchCursos();
      }
    } catch (err) {
      console.error(err);
      alert('Erro ao remover a disciplina.');
    }
  };

  const handleDeleteCurso = async (cursoId) => {
    const isConfirmed = window.confirm(
      'Tem certeza que deseja deletar este curso? Todas as suas disciplinas também serão removidas permanentemente.'
    );

    if (isConfirmed) {
      try {
        await api.delete(`/curso/${cursoId}`);
        alert('Curso deletado com sucesso!');
        fetchCursos(); 
      } catch (err) {
        console.error('Erro ao deletar o curso:', err);
        alert('Não foi possível deletar o curso.');
      }
    }
  };

  const renderContent = () => {
    if (loading) return <p className="loading">Carregando...</p>;
    if (error && view !== 'list') return <p className="error">{error}</p>;

    switch (view) {
      case 'edit':
        return <EditCourseForm curso={selectedCourse} onSave={handleSaveEdit} onCancel={handleShowAll} />;
      case 'single':
        return (
          <CourseList 
            cursos={[selectedCourse]} 
            onEdit={handleEdit} 
            onAddDisciplina={handleAddDisciplina}
            onRemoveDisciplina={handleRemoveDisciplina}
            onDelete={handleDeleteCurso}
          />
        );
      case 'list':
      default:
        return (
          <CourseList 
            cursos={cursos} 
            onEdit={handleEdit} 
            onAddDisciplina={handleAddDisciplina}
            onRemoveDisciplina={handleRemoveDisciplina}
            onDelete={handleDeleteCurso}
          />
        );
    }
  };

  return (
    <div className="app-container">
      <header className="header">
        <h1 className="title">Gestão de Cursos</h1>
      </header>
      
      {view !== 'edit' && (
        <section className="section">
          <h2 className="section-title">Adicionar Novo Curso</h2>
          <form onSubmit={handleCreateSubmit}>
            <div className="form-group">
              <label htmlFor="nome">Nome do Curso</label>
              <input type="text" id="nome" value={nome} onChange={(e) => setNome(e.target.value)} required />
            </div>
            <div className="form-group">
              <label htmlFor="cargaHoraria">Carga Horária (horas)</label>
              <input type="number" id="cargaHoraria" value={cargaHoraria} onChange={(e) => setCargaHoraria(e.target.value)} required />
            </div>
            <div className="form-group">
              <label htmlFor="dataInicio">Data de Início</label>
              <input type="date" id="dataInicio" value={dataInicio} onChange={(e) => setDataInicio(e.target.value)} required />
            </div>
            <div className="form-group">
              <label htmlFor="disciplinas">Disciplinas (separadas por vírgula)</label>
              <textarea id="disciplinas" value={disciplinasStr} onChange={(e) => setDisciplinasStr(e.target.value)} placeholder="Ex: Algoritmos, Banco de Dados, Redes" required></textarea>
            </div>
            <button type="submit" className="submit-btn" disabled={isSubmitting}>
              {isSubmitting ? 'Salvando...' : 'Salvar Curso'}
            </button>
            {error && <p className="error" style={{marginTop: '15px'}}>{error}</p>}
          </form>
        </section>
      )}

      <section className="section">
        <h2 className="section-title">Cursos Disponíveis</h2>
        <div className="toolbar">
          <div className="search-bar">
            <input 
              type="number" 
              placeholder="Buscar curso por ID" 
              value={searchId}
              onChange={(e) => setSearchId(e.target.value)}
            />
            <button onClick={handleSearch}>Buscar</button>
          </div>
          {view !== 'list' && (
            <button onClick={handleShowAll}>Mostrar Todos</button>
          )}
        </div>
        {renderContent()}
        {error && view === 'list' && <p className="error">{error}</p>}
      </section>
    </div>
  );
}

export default App;