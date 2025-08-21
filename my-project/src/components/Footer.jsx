import React from "react";
import { FiMail, FiPhone, FiMapPin, FiGlobe, FiChevronDown } from "react-icons/fi";
import { FaLinkedinIn, FaInstagram, FaFacebookF, FaYoutube } from "react-icons/fa";

const Footer = () => {
  return (
    <footer className="bg-[#181818] text-[#FFFFFD] py-10 font-sans">
      <div className="max-w-6xl mx-auto px-6">

        {/* Top bar */}
        <div className="flex justify-between items-center flex-wrap mb-6">
          <div className="text-xl font-bold uppercase">azimute</div>
          <p className="text-sm text-[#B5B6B6]">Transformação digital que realmente funciona.</p>
        </div>

        <div className="h-px bg-[#333] mb-6"></div>

        {/* Main grid */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-6 mb-6">
          {/* Empresa */}
          <div>
            <h5 className="text-sm font-semibold mb-3">Empresa</h5>
            <ul className="space-y-2 text-[#B5B6B6]">
              <li><a href="#" className="hover:text-[#FFFFFD]">Sobre Nós</a></li>
              <li><a href="#" className="hover:text-[#FFFFFD]">Serviços</a></li>
              <li><a href="#" className="hover:text-[#FFFFFD]">Testemunhos</a></li>
              <li><a href="#" className="hover:text-[#FFFFFD]">Contacto</a></li>
            </ul>
          </div>

          {/* Navegação */}
          <div>
            <h5 className="text-sm font-semibold mb-3">Navegação</h5>
            <ul className="space-y-2 text-[#B5B6B6]">
              <li><a href="#" className="hover:text-[#FFFFFD]">Benefícios principais</a></li>
              <li><a href="#" className="hover:text-[#FFFFFD]">Os nossos serviços</a></li>
              <li><a href="#" className="hover:text-[#FFFFFD]">Porquê salesforce</a></li>
              <li><a href="#" className="hover:text-[#FFFFFD]">Testemunhos</a></li>
            </ul>
          </div>

          {/* Contacto */}
          <div>
            <h5 className="text-sm font-semibold mb-3">Contacto</h5>
            <ul className="space-y-2">
              <li className="flex items-center gap-2"><FiMail /> info@azimute.pt</li>
              <li className="flex items-center gap-2"><FiPhone /> +351 123 456 789</li>
              <li className="flex items-center gap-2"><FiMapPin /> Lisboa, Portugal</li>
            </ul>
          </div>

          {/* Language + Social */}
          <div className="text-right">
            <button className="bg-[#222] px-3 py-2 rounded-md inline-flex items-center gap-2 text-sm">
              <FiGlobe /> Português <FiChevronDown className="text-xs" />
            </button>
            <div className="flex justify-end gap-3 mt-4">
              <a href="#" className="w-8 h-8 bg-[#222] flex items-center justify-center rounded-full hover:bg-[#444]"><FaLinkedinIn /></a>
              <a href="#" className="w-8 h-8 bg-[#222] flex items-center justify-center rounded-full hover:bg-[#444]"><FaInstagram /></a>
              <a href="#" className="w-8 h-8 bg-[#222] flex items-center justify-center rounded-full hover:bg-[#444]"><FaFacebookF /></a>
              <a href="#" className="w-8 h-8 bg-[#222] flex items-center justify-center rounded-full hover:bg-[#444]"><FaYoutube /></a>
            </div>
          </div>
        </div>

        {/* Bottom */}
        <div className="border-t border-[#333] pt-4 flex justify-between flex-wrap text-xs text-[#B5B6B6]">
          <p>© 2025 Azimute. Todos os direitos reservados.</p>
          <div className="flex gap-4">
            <a href="#" className="hover:text-[#FFFFFD]">Termos e Condições</a>
            <a href="#" className="hover:text-[#FFFFFD]">Política de Privacidade</a>
            <a href="#" className="hover:text-[#FFFFFD]">Cookies</a>
          </div>
        </div>

      </div>
    </footer>
  );
};

export default Footer;
