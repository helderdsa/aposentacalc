import React, { useState } from 'react';
import { IoIosMan, IoIosWoman } from 'react-icons/io';
import { HiUserGroup, HiAcademicCap } from 'react-icons/hi2';
import { CalculationData, FormErrors } from '../types';

interface CalculationFormProps {
  onSubmit: (data: CalculationData) => void;
}

const CalculationForm: React.FC<CalculationFormProps> = ({ onSubmit }) => {
  const [formData, setFormData] = useState<CalculationData>({
    sexo: 'Homem',
    dataDeNascimento: '',
    categoria: 'Servidor',
    tempoDeContribuicao: {
      anos: 0,
      meses: 0
    },
    dataDeIngressoServicoPublico: '',
    maisde5AnosNoCargo: false
  });

  const [errors, setErrors] = useState<FormErrors>({});

  const validateForm = (): boolean => {
    const newErrors: FormErrors = {};

    if (!formData.dataDeNascimento) {
      newErrors.dataDeNascimento = 'Data de nascimento é obrigatória';
    }

    if (!formData.dataDeIngressoServicoPublico) {
      newErrors.dataDeIngressoServicoPublico = 'Data de ingresso no serviço público é obrigatória';
    }

    if (formData.tempoDeContribuicao.anos < 0 || formData.tempoDeContribuicao.meses < 0) {
      newErrors.tempoDeContribuicao = 'Tempo de contribuição deve ser positivo';
    }

    if (formData.tempoDeContribuicao.meses > 11) {
      newErrors.tempoDeContribuicao = 'Meses não podem ser maior que 11';
    }

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (validateForm()) {
      onSubmit(formData);
    }
  };

  const handleInputChange = (field: keyof CalculationData, value: any) => {
    setFormData(prev => ({
      ...prev,
      [field]: value
    }));
    
    // Limpar erro do campo quando usuário começar a digitar (apenas campos com validação)
    if (field !== 'maisde5AnosNoCargo' && errors[field as keyof FormErrors]) {
      setErrors(prev => ({
        ...prev,
        [field]: undefined
      }));
    }
  };

  const handleTempoContribuicaoChange = (type: 'anos' | 'meses', value: number) => {
    setFormData(prev => ({
      ...prev,
      tempoDeContribuicao: {
        ...prev.tempoDeContribuicao,
        [type]: Math.max(0, value)
      }
    }));

    if (errors.tempoDeContribuicao) {
      setErrors(prev => ({
        ...prev,
        tempoDeContribuicao: undefined
      }));
    }
  };

  return (
    <div className="max-w-2xl mx-auto bg-white rounded-lg shadow-md p-8">
      <h2 className="text-2xl font-bold text-gray-800 mb-6 text-center">
        Formulário de Cálculo de Aposentadoria
      </h2>
      
      <form onSubmit={handleSubmit} className="space-y-6">
        {/* Sexo */}
        <div>
          <label className="block text-sm font-medium text-gray-700 mb-3">
            Sexo *
          </label>
          <div className="grid grid-cols-2 gap-3 sm:flex sm:space-x-4 sm:gap-0">
            {[
              { value: 'Homem', icon: IoIosMan, label: 'Homem' },
              { value: 'Mulher', icon: IoIosWoman, label: 'Mulher' }
            ].map(({ value, icon: Icon, label }) => (
              <button
                key={value}
                type="button"
                onClick={() => handleInputChange('sexo', value as 'Homem' | 'Mulher')}
                className={`flex flex-col items-center justify-center p-4 rounded-lg border-2 transition-all duration-200 min-h-[100px] ${
                  formData.sexo === value
                    ? 'border-blue-500 bg-blue-50 text-blue-700'
                    : 'border-gray-300 bg-white text-gray-600 hover:border-gray-400 hover:bg-gray-50'
                }`}
              >
                <Icon size={32} className="mb-2" />
                <span className="text-sm font-medium">{label}</span>
              </button>
            ))}
          </div>
          {errors.sexo && <p className="text-red-500 text-sm mt-1">{errors.sexo}</p>}
        </div>

        {/* Data de Nascimento */}
        <div>
          <label className="block text-sm font-medium text-gray-700 mb-2">
            Data de Nascimento *
          </label>
          <input
            type="date"
            value={formData.dataDeNascimento}
            onChange={(e) => handleInputChange('dataDeNascimento', e.target.value)}
            className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent"
          />
          {errors.dataDeNascimento && <p className="text-red-500 text-sm mt-1">{errors.dataDeNascimento}</p>}
        </div>

        {/* Categoria */}
        <div>
          <label className="block text-sm font-medium text-gray-700 mb-3">
            Categoria *
          </label>
          <div className="grid grid-cols-2 gap-3 sm:flex sm:space-x-4 sm:gap-0">
            {[
              { value: 'Servidor', icon: HiUserGroup, label: 'Servidor Público' },
              { value: 'Professor', icon: HiAcademicCap, label: 'Professor' }
            ].map(({ value, icon: Icon, label }) => (
              <button
                key={value}
                type="button"
                onClick={() => handleInputChange('categoria', value as 'Servidor' | 'Professor')}
                className={`flex flex-col items-center justify-center p-4 rounded-lg border-2 transition-all duration-200 min-h-[100px] ${
                  formData.categoria === value
                    ? 'border-blue-500 bg-blue-50 text-blue-700'
                    : 'border-gray-300 bg-white text-gray-600 hover:border-gray-400 hover:bg-gray-50'
                }`}
              >
                <Icon size={32} className="mb-2" />
                <span className="text-sm font-medium text-center">{label}</span>
              </button>
            ))}
          </div>
          {errors.categoria && <p className="text-red-500 text-sm mt-1">{errors.categoria}</p>}
        </div>

        {/* Tempo de Contribuição */}
        <div>
          <label className="block text-sm font-medium text-gray-700 mb-2">
            Tempo de Contribuição *
          </label>
          <div className="flex space-x-4">
            <div className="flex-1">
              <label className="block text-xs text-gray-600 mb-1">Anos</label>
              <input
                type="number"
                min="0"
                value={formData.tempoDeContribuicao.anos}
                onChange={(e) => handleTempoContribuicaoChange('anos', parseInt(e.target.value) || 0)}
                className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                placeholder="0"
              />
            </div>
            <div className="flex-1">
              <label className="block text-xs text-gray-600 mb-1">Meses</label>
              <input
                type="number"
                min="0"
                max="11"
                value={formData.tempoDeContribuicao.meses}
                onChange={(e) => handleTempoContribuicaoChange('meses', parseInt(e.target.value) || 0)}
                className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                placeholder="0"
              />
            </div>
          </div>
          {errors.tempoDeContribuicao && <p className="text-red-500 text-sm mt-1">{errors.tempoDeContribuicao}</p>}
        </div>

        {/* Data de Ingresso no Serviço Público */}
        <div>
          <label className="block text-sm font-medium text-gray-700 mb-2">
            Data de Ingresso no Serviço Público *
          </label>
          <input
            type="date"
            value={formData.dataDeIngressoServicoPublico}
            onChange={(e) => handleInputChange('dataDeIngressoServicoPublico', e.target.value)}
            className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent"
          />
          {errors.dataDeIngressoServicoPublico && <p className="text-red-500 text-sm mt-1">{errors.dataDeIngressoServicoPublico}</p>}
        </div>

        {/* Mais de 5 anos no cargo */}
        <div>
          <label className="flex items-center space-x-3 cursor-pointer">
            <input
              type="checkbox"
              checked={formData.maisde5AnosNoCargo}
              onChange={(e) => handleInputChange('maisde5AnosNoCargo', e.target.checked)}
              className="w-4 h-4 text-blue-600 bg-gray-100 border-gray-300 rounded focus:ring-blue-500 focus:ring-2"
            />
            <span className="text-sm font-medium text-gray-700">
              Estou há mais de 5 anos no cargo atual
            </span>
          </label>
          <p className="text-xs text-gray-500 mt-1 ml-7">
            Marque esta opção se você está exercendo o cargo atual há mais de 5 anos
          </p>
        </div>

        {/* Botão Submit */}
        <div className="pt-4">
          <button
            type="submit"
            className="w-full bg-blue-600 hover:bg-blue-700 text-white font-semibold py-3 px-4 rounded-md transition duration-200 ease-in-out transform hover:scale-105 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:ring-opacity-50"
          >
            Calcular Aposentadoria
          </button>
        </div>
      </form>
    </div>
  );
};

export default CalculationForm;