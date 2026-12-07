import React, { useState, useEffect } from 'react';
import { rsvpService } from '../services/rsvpService';
import type { InvitacionConfig } from '../types/invitacion';
import clienteMock from '../data/config';

interface OrganizerFooterProps {
  config: InvitacionConfig;
  vista: 'invitacion' | 'admin';
  setVista: (vista: 'invitacion' | 'admin') => void;
  tema: InvitacionConfig['tema'];
}

export const OrganizerFooter: React.FC<OrganizerFooterProps> = ({ config, vista, setVista, tema }) => {
  const [mostrarModalDescarga, setMostrarModalDescarga] = useState(false);
  const [passwordInput, setPasswordInput] = useState('');
  const [errorPassword, setErrorPassword] = useState(false);
  const [descargando, setDescargando] = useState(false);
  
  const [esModoAdmin, setEsModoAdmin] = useState(false);

  useEffect(() => {
    // Detecta si la URL tiene simplemente "?admin" (sin exponer ninguna clave)
    const params = new URLSearchParams(window.location.search);
    if (params.has('admin')) {
      setEsModoAdmin(true);
    }
  }, []);

  const slugActual = config?.slug || clienteMock?.slug;

  const handleVerificarYDescargar = async (e: React.FormEvent) => {
    e.preventDefault();
    if (passwordInput === config.adminPassword) {
      setErrorPassword(false);
      setDescargando(true);
      try {
        await rsvpService.exportarConfirmadosExcel(slugActual);
        setMostrarModalDescarga(false);
        setPasswordInput('');
      } catch (err) {
        console.error("Error al descargar Excel:", err);
      } finally {
        setDescargando(false);
      }
    } else {
      setErrorPassword(true);
    }
  };

  // Si no se usa el parámetro secreto "?admin", se oculta todo para los invitados
  if (!esModoAdmin) return null;

  const mostrarAcceso = config.modulos?.accesoOrganizador;
  const mostrarCsv = vista === 'invitacion' && config.modulos?.descargarListaCsv;

  if (!mostrarAcceso && !mostrarCsv) return null;

  return (
    <>
      <footer className="mt-8 text-center text-xs text-slate-400 space-y-3">
        {/* 1. Acceso Directo al Panel de Organizadores (Sin pedir contraseña) */}
        {mostrarAcceso && (
          <div>
            <button
              onClick={() => {
                setVista(vista === 'invitacion' ? 'admin' : 'invitacion');
              }}
              className="hover:underline font-medium text-slate-500 cursor-pointer"
            >
              {vista === 'invitacion' ? '🔑 Acceso a Organizadores (Panel)' : '← Regresar a la Invitación'}
            </button>
          </div>
        )}

        {/* 2. Botón de descarga directa en XLSX (Este sí pedirá contraseña mediante el modal) */}
        {mostrarCsv && (
          <div className="pt-1">
            <button
              onClick={() => {
                setMostrarModalDescarga(true);
                setPasswordInput('');
                setErrorPassword(false);
              }}
              className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-xl text-xs font-semibold text-white shadow-sm transition-all cursor-pointer"
              style={{ backgroundColor: tema.primary }}
            >
              📥 Descargar lista de invitados (XLSX)
            </button>
          </div>
        )}
      </footer>

      {/* MODAL DE CONTRASEÑA ÚNICAMENTE PARA DESCARGAR EXCEL */}
      {mostrarModalDescarga && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/50 backdrop-blur-xs px-4">
          <div className="bg-white rounded-2xl shadow-xl max-w-sm w-full p-6 text-center space-y-4 animate-in fade-in zoom-in duration-200">
            <div className="w-12 h-12 rounded-full bg-amber-50 mx-auto flex items-center justify-center text-amber-600">
              🔒
            </div>
            <h3 className="font-bold text-base text-slate-800">
              Descargar Lista Excel
            </h3>
            <p className="text-xs text-slate-500">
              Ingresa la contraseña para generar el archivo XLSX con los invitados confirmados.
            </p>

            <form onSubmit={handleVerificarYDescargar} className="space-y-3">
              <input
                type="password"
                placeholder="Contraseña"
                value={passwordInput}
                onChange={(e) => setPasswordInput(e.target.value)}
                className="w-full px-4 py-2.5 rounded-xl border border-slate-300 text-xs text-center focus:outline-none focus:ring-2 focus:ring-slate-400"
                autoFocus
              />

              {errorPassword && (
                <p className="text-red-500 text-[11px] font-medium">
                  Contraseña incorrecta. Intenta de nuevo.
                </p>
              )}

              <div className="flex gap-2 pt-2">
                <button
                  type="button"
                  onClick={() => setMostrarModalDescarga(false)}
                  className="flex-1 py-2.5 rounded-xl border border-slate-200 text-xs font-semibold text-slate-600 hover:bg-slate-50 transition-all cursor-pointer"
                >
                  Cancelar
                </button>
                <button
                  type="submit"
                  disabled={descargando}
                  className="flex-1 py-2.5 rounded-xl text-xs font-semibold text-white shadow-md transition-all cursor-pointer disabled:opacity-50"
                  style={{ backgroundColor: tema.primary }}
                >
                  {descargando ? 'Generando...' : 'Descargar'}
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </>
  );
};