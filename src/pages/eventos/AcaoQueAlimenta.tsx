import React from 'react';
import Layout from '../../components/Layout';
import PageTitle from '../../components/PageTitle';
import AcaoQueAlimentaGallery from '../../components/AcaoQueAlimentaGallery';

export default function AcaoQueAlimenta() {
  return (
    <Layout showLogo={true} showBackButton={true} headerColor="bg-[#f14042]">
      <div className="py-0">
        <PageTitle 
          title="AÇÃO QUE ALIMENTA" 
          subtitle="Entrega regular de alimentos para famílias em vulnerabilidade. Critérios claros e acompanhamento social.

• Cadastro atualizado
• Prestação de contas
• Doações de pessoas e empresas"
        />
      </div>
      
      <div className="max-w-6xl mx-auto px-6 md:px-12 py-8 md:py-16">
        <AcaoQueAlimentaGallery />
      </div>
    </Layout>
  );
}