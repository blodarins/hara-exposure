import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { 
  Upload, 
  FileJson, 
  AlertCircle, 
  CheckCircle2, 
  Loader2,
  Download,
  ChevronDown,
  ChevronUp,
  Database,
  Cpu,
  BarChart3,
  Shield,
  AlertTriangle,
  Info,
  ArrowLeft
} from 'lucide-react';

export default function HaraAnalyzer({ onBackToHome }) {
  const [scenarios, setScenarios] = useState('');
  const [file, setFile] = useState(null);
  const [loading, setLoading] = useState(false);
  const [results, setResults] = useState(null);
  const [errors, setErrors] = useState([]);
  const [expandedCards, setExpandedCards] = useState(new Set());

  // Пример JSON для демонстрации
  const exampleJson = `[
  {
    "id": "SC-001",
    "malfunction": "Отказ системы распознавания препятствия",
    "scenario": "Автомобиль движется в городской среде со скоростью 50 км/ч",
    "event": "Пешеход появляется перед автомобилем",
    "harm": "Наезд на пешехода",
    "odd": {
      "road_type": "urban",
      "speed": "50 km/h",
      "weather": "rain"
    },
    "conditions": {
      "traffic_density": "high",
      "time_of_day": "night"
    }
  }
]`;

  // Обработка загрузки файла
  const handleFileUpload = (e) => {
    const uploadedFile = e.target.files[0];
    if (uploadedFile) {
      setFile(uploadedFile);
      const reader = new FileReader();
      reader.onload = (event) => {
        setScenarios(event.target.result);
      };
      reader.readAsText(uploadedFile);
    }
  };

  // Валидация на клиенте
  const validateClientSide = () => {
    try {
      const data = JSON.parse(scenarios);
      if (!Array.isArray(data)) {
        setErrors(['JSON должен содержать массив сценариев']);
        return false;
      }
      setErrors([]);
      return true;
    } catch (error) {
      setErrors(['Невалидный JSON: ' + error.message]);
      return false;
    }
  };

  // Отправка на анализ
  const handleAnalyze = async () => {
    if (!validateClientSide()) return;

    setLoading(true);
    setErrors([]);
    setResults(null);

    try {
      const data = JSON.parse(scenarios);
      
      const response = await fetch('/api/analyze', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({ scenarios: data }),
      });

      const result = await response.json();

      if (result.success) {
        setResults(result);
      } else {
        setErrors(result.errors || ['Ошибка при анализе']);
      }
    } catch (error) {
      setErrors(['Ошибка соединения с сервером: ' + error.message]);
    } finally {
      setLoading(false);
    }
  };

  // Переключение раскрытия карточки
  const toggleCard = (id) => {
    const newExpanded = new Set(expandedCards);
    if (newExpanded.has(id)) {
      newExpanded.delete(id);
    } else {
      newExpanded.add(id);
    }
    setExpandedCards(newExpanded);
  };

  // Экспорт результатов
  const exportResults = () => {
    if (!results) return;
    
    const dataStr = JSON.stringify(results, null, 2);
    const dataBlob = new Blob([dataStr], { type: 'application/json' });
    const url = URL.createObjectURL(dataBlob);
    const link = document.createElement('a');
    link.href = url;
    link.download = `hara-results-${new Date().toISOString().split('T')[0]}.json`;
    link.click();
  };

  // Экспорт таблицы в CSV
  const exportTableCSV = () => {
    if (!results?.haraTable) return;

    const headers = ['ID', 'Отказ', 'Сценарий', 'Событие', 'Вред', 'S', 'E', 'C', 'ASIL', 'P_occurrence', 'K_conditions', 'P_total', 'Метод', 'Пояснение'];
    const rows = results.haraTable.map(row => [
      row.id,
      row.malfunction,
      row.scenario,
      row.event,
      row.harm,
      row.S,
      row.E,
      row.C,
      row.ASIL,
      row.P_occurrence,
      row.K_conditions,
      row.P_total,
      row.method,
      row.explanation
    ]);

    const csvContent = [
      headers.join(','),
      ...rows.map(row => row.map(cell => `"${cell}"`).join(','))
    ].join('\n');

    const blob = new Blob([csvContent], { type: 'text/csv;charset=utf-8;' });
    const url = URL.createObjectURL(blob);
    const link = document.createElement('a');
    link.href = url;
    link.download = `hara-table-${new Date().toISOString().split('T')[0]}.csv`;
    link.click();
  };

  return (
    <div className="min-h-screen bg-bg text-text py-24 px-6">
      <div className="max-w-7xl mx-auto">
        {/* Кнопка возврата */}
        <motion.button
          initial={{ opacity: 0, x: -20 }}
          animate={{ opacity: 1, x: 0 }}
          whileHover={{ x: -5 }}
          onClick={onBackToHome}
          className="mb-8 flex items-center gap-2 text-text-soft hover:text-accent transition-colors"
        >
          <ArrowLeft className="w-5 h-5" />
          Вернуться на главную
        </motion.button>

        {/* Заголовок */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          className="text-center mb-12"
        >
          <h1 className="text-5xl font-bold mb-4">
            HARA <span className="text-gradient">Анализ</span>
          </h1>
          <p className="text-xl text-text-soft max-w-2xl mx-auto">
            Загрузите JSON со сценариями для автоматической оценки параметра Exposure (E)
          </p>
        </motion.div>

        {/* Блок загрузки */}
        <div className="grid lg:grid-cols-2 gap-8 mb-12">
          {/* Загрузка файла */}
          <motion.div
            initial={{ opacity: 0, x: -50 }}
            animate={{ opacity: 1, x: 0 }}
            className="glass border border-line-strong rounded-xl p-6"
          >
            <h3 className="text-xl font-semibold mb-4 flex items-center gap-2">
              <Upload className="w-5 h-5 text-accent" />
              Загрузка файла
            </h3>

            <label className="block w-full cursor-pointer">
              <div className="border-2 border-dashed border-line-strong rounded-lg p-8 text-center hover:border-accent transition-colors">
                <FileJson className="w-12 h-12 mx-auto mb-3 text-accent" />
                <p className="text-text-soft mb-2">
                  Нажмите для выбора JSON файла
                </p>
                <p className="text-sm text-text-soft">
                  {file ? file.name : 'Файл не выбран'}
                </p>
              </div>
              <input
                type="file"
                accept=".json"
                onChange={handleFileUpload}
                className="hidden"
              />
            </label>
          </motion.div>

          {/* Ручной ввод */}
          <motion.div
            initial={{ opacity: 0, x: 50 }}
            animate={{ opacity: 1, x: 0 }}
            className="glass border border-line-strong rounded-xl p-6"
          >
            <h3 className="text-xl font-semibold mb-4 flex items-center gap-2">
              <FileJson className="w-5 h-5 text-accent" />
              Ручной ввод JSON
            </h3>

            <textarea
              value={scenarios}
              onChange={(e) => setScenarios(e.target.value)}
              placeholder={exampleJson}
              className="w-full h-64 bg-panel-2 border border-line rounded-lg p-4 text-sm font-mono resize-none focus:outline-none focus:border-accent"
            />
          </motion.div>
        </div>

        {/* Кнопки действий */}
        <div className="flex justify-center gap-4 mb-12">
          <motion.button
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            onClick={handleAnalyze}
            disabled={loading || !scenarios}
            className="px-8 py-4 rounded-lg bg-accent text-accent-ink font-semibold flex items-center gap-2 disabled:opacity-50 disabled:cursor-not-allowed"
          >
            {loading ? (
              <>
                <Loader2 className="w-5 h-5 animate-spin" />
                Анализ...
              </>
            ) : (
              <>
                <BarChart3 className="w-5 h-5" />
                Запустить анализ
              </>
            )}
          </motion.button>

          {results && (
            <>
              <motion.button
                initial={{ opacity: 0, scale: 0.8 }}
                animate={{ opacity: 1, scale: 1 }}
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                onClick={exportResults}
                className="px-8 py-4 rounded-lg glass border border-line-strong font-semibold flex items-center gap-2"
              >
                <Download className="w-5 h-5" />
                Экспорт JSON
              </motion.button>

              <motion.button
                initial={{ opacity: 0, scale: 0.8 }}
                animate={{ opacity: 1, scale: 1 }}
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                onClick={exportTableCSV}
                className="px-8 py-4 rounded-lg glass border border-line-strong font-semibold flex items-center gap-2"
              >
                <Download className="w-5 h-5" />
                Экспорт CSV
              </motion.button>
            </>
          )}
        </div>

        {/* Ошибки */}
        {errors.length > 0 && (
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="glass border border-danger rounded-xl p-6 mb-12"
          >
            <div className="flex items-start gap-3">
              <AlertCircle className="w-6 h-6 text-danger flex-shrink-0 mt-1" />
              <div>
                <h3 className="text-xl font-semibold mb-2 text-danger">Ошибки валидации</h3>
                <ul className="space-y-1">
                  {errors.map((error, i) => (
                    <li key={i} className="text-text-soft">{error}</li>
                  ))}
                </ul>
              </div>
            </div>
          </motion.div>
        )}

        {/* Результаты */}
        {results && (
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
          >
            {/* Статус анализа */}
            <div className="glass border border-line-strong rounded-xl p-6 mb-8">
              <div className="flex items-center justify-between flex-wrap gap-4">
                <div className="flex items-center gap-3">
                  <CheckCircle2 className="w-6 h-6 text-success" />
                  <div>
                    <h3 className="text-xl font-semibold">Анализ завершён</h3>
                    <p className="text-text-soft">
                      Обработано сценариев: {results.totalScenarios}
                    </p>
                  </div>
                </div>

                <div className="flex gap-4">
                  {results.usedFlowise && (
                    <div className="flex items-center gap-2 px-4 py-2 rounded-lg bg-success/20 border border-success/30">
                      <Cpu className="w-4 h-4 text-success" />
                      <span className="text-sm text-success">FlowiseAI</span>
                    </div>
                  )}
                  {results.usedFallback && (
                    <div className="flex items-center gap-2 px-4 py-2 rounded-lg bg-warning/20 border border-warning/30">
                      <AlertTriangle className="w-4 h-4 text-warning" />
                      <span className="text-sm text-warning">Локальная логика</span>
                    </div>
                  )}
                </div>
              </div>

              {results.flowiseError && (
                <div className="mt-4 p-4 rounded-lg bg-warning/10 border border-warning/20">
                  <p className="text-sm text-warning flex items-center gap-2">
                    <Info className="w-4 h-4" />
                    AI-сервис недоступен или вернул некорректный формат. Использована локальная логика расчёта.
                  </p>
                </div>
              )}
            </div>

            {/* Карточки сценариев */}
            <h2 className="text-3xl font-bold mb-6">Результаты по сценариям</h2>
            <div className="grid gap-4 mb-12">
              {results.results.map((result, i) => (
                <ScenarioCard
                  key={result.id}
                  result={result}
                  scenario={results.haraTable.find(s => s.id === result.id)}
                  expanded={expandedCards.has(result.id)}
                  onToggle={() => toggleCard(result.id)}
                  index={i}
                />
              ))}
            </div>

            {/* HARA Таблица */}
            <HaraTable data={results.haraTable} />
          </motion.div>
        )}
      </div>
    </div>
  );
}

// Компонент карточки сценария
function ScenarioCard({ result, scenario, expanded, onToggle, index }) {
  const getEColor = (e) => {
    if (e === 'E4') return 'danger';
    if (e === 'E3') return 'warning';
    if (e === 'E2') return 'success';
    return 'accent';
  };

  const color = getEColor(result.E);

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ delay: index * 0.05 }}
      className="glass border border-line-strong rounded-xl overflow-hidden"
    >
      <div
        className="p-6 cursor-pointer hover:bg-panel-2/50 transition-colors"
        onClick={onToggle}
      >
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-4">
            <div className={`w-16 h-16 rounded-lg bg-${color}/20 border border-${color}/30 flex items-center justify-center`}>
              <span className={`text-2xl font-bold text-${color}`}>{result.E}</span>
            </div>
            <div>
              <h3 className="text-xl font-semibold">{result.id}</h3>
              <p className="text-text-soft">{scenario?.malfunction}</p>
            </div>
          </div>

          <div className="flex items-center gap-4">
            <div className="text-right">
              <div className="text-sm text-text-soft">P_total</div>
              <div className="text-xl font-bold">{result.P_total.toFixed(3)}</div>
            </div>
            {expanded ? <ChevronUp className="w-5 h-5" /> : <ChevronDown className="w-5 h-5" />}
          </div>
        </div>
      </div>

      <AnimatePresence>
        {expanded && (
          <motion.div
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: 'auto', opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            className="border-t border-line"
          >
            <div className="p-6 space-y-4">
              <div className="grid md:grid-cols-3 gap-4">
                <div className="p-4 rounded-lg bg-panel-2">
                  <div className="text-sm text-text-soft mb-1">P_occurrence</div>
                  <div className="text-2xl font-bold">{result.P_occurrence.toFixed(3)}</div>
                </div>
                <div className="p-4 rounded-lg bg-panel-2">
                  <div className="text-sm text-text-soft mb-1">K_conditions</div>
                  <div className="text-2xl font-bold">{result.K_conditions.toFixed(3)}</div>
                </div>
                <div className="p-4 rounded-lg bg-panel-2">
                  <div className="text-sm text-text-soft mb-1">Метод</div>
                  <div className="text-lg font-semibold">
                    {result.localFallback ? 'Локальный' : 'FlowiseAI'}
                  </div>
                </div>
              </div>

              <div className="p-4 rounded-lg bg-panel-2">
                <div className="text-sm text-text-soft mb-2">Сценарий</div>
                <p className="text-text">{scenario?.scenario}</p>
              </div>

              <div className="p-4 rounded-lg bg-panel-2">
                <div className="text-sm text-text-soft mb-2">Событие</div>
                <p className="text-text">{scenario?.event}</p>
              </div>

              <div className="p-4 rounded-lg bg-panel-2">
                <div className="text-sm text-text-soft mb-2">Вред</div>
                <p className="text-text">{scenario?.harm}</p>
              </div>

              <div className="p-4 rounded-lg bg-accent/10 border border-accent/20">
                <div className="text-sm text-accent mb-2 font-semibold">Пояснение</div>
                <p className="text-text-soft">{result.explanation}</p>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </motion.div>
  );
}

// Компонент HARA таблицы
function HaraTable({ data }) {
  return (
    <div>
      <h2 className="text-3xl font-bold mb-6">HARA Таблица</h2>
      <div className="glass border border-line-strong rounded-xl overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full">
            <thead className="bg-panel-2">
              <tr>
                {['ID', 'Отказ', 'E', 'P_total', 'Метод', 'ASIL'].map((header) => (
                  <th key={header} className="px-4 py-3 text-left text-sm font-semibold border-b border-line">
                    {header}
                  </th>
                ))}
              </tr>
            </thead>
            <tbody>
              {data.map((row, i) => (
                <motion.tr
                  key={row.id}
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  transition={{ delay: i * 0.03 }}
                  className="border-b border-line hover:bg-panel-2/50 transition-colors"
                >
                  <td className="px-4 py-3 font-mono text-sm">{row.id}</td>
                  <td className="px-4 py-3 text-sm max-w-xs truncate">{row.malfunction}</td>
                  <td className="px-4 py-3">
                    <span className={`px-3 py-1 rounded-full text-sm font-semibold ${
                      row.E === 'E4' ? 'bg-danger/20 text-danger' :
                      row.E === 'E3' ? 'bg-warning/20 text-warning' :
                      row.E === 'E2' ? 'bg-success/20 text-success' :
                      'bg-accent/20 text-accent'
                    }`}>
                      {row.E}
                    </span>
                  </td>
                  <td className="px-4 py-3 font-mono text-sm">{row.P_total.toFixed(3)}</td>
                  <td className="px-4 py-3 text-sm">{row.method === 'flowise' ? 'AI' : 'Local'}</td>
                  <td className="px-4 py-3 font-semibold">{row.ASIL || '-'}</td>
                </motion.tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}
