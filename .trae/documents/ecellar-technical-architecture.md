# Documento de Arquitetura Técnica - eCellar

## 1. Design da Arquitetura

```mermaid
graph TD
    A[Navegador do Usuário] --> B[Aplicação Frontend React]
    B --> C[Supabase SDK]
    C --> D[Serviços Supabase]

    subgraph "Camada Frontend"
        B
    end

    subgraph "Camada de Serviços (Fornecida pelo Supabase)"
        D
    end
```

## 2. Descrição das Tecnologias

* Frontend: React\@18 + TailwindCSS\@3 + Vite

* Backend: Supabase (PostgreSQL + Auth + Storage)

* Hospedagem: Vercel (Frontend) + Supabase (Backend)

## 3. Definições de Rotas

| Rota          | Propósito                                              |
| ------------- | ------------------------------------------------------ |
| /             | Página inicial com hero, projetos em destaque e serviços |
| /projetos     | Galeria completa de adegas climatizadas com filtros    |
| /sobre-nos    | História da empresa e expertise técnica                 |
| /servicos     | Climatização, projetos arquitetônicos e consultoria    |
| /contato      | Formulário de orçamento, newsletter e localização      |
| /admin        | Painel administrativo para gerenciar conteúdo (futuro) |

## 4. Definições de API

### 4.1 APIs Principais

**Gerenciamento de Projetos**

```
GET /api/projects
```

Response:

| Nome do Parâmetro | Tipo    | Descrição                        |
| ----------------- | ------- | -------------------------------- |
| id                | string  | ID único do projeto              |
| name              | string  | Nome do projeto                  |
| type              | string  | Tipo (residencial/comercial)     |
| capacity          | number  | Capacidade em garrafas           |
| year              | number  | Ano de execução                  |
| description       | string  | Descrição técnica detalhada      |
| image\_url        | string  | URL da imagem                    |
| specifications    | object  | Especificações de climatização   |
| featured          | boolean | Se é projeto em destaque         |

**Newsletter Signup**

```
POST /api/newsletter
```

Request:

| Nome do Parâmetro | Tipo   | Obrigatório | Descrição        |
| ----------------- | ------ | ----------- | ---------------- |
| email             | string | true        | Email do usuário |
| name              | string | false       | Nome do usuário  |

Response:

| Nome do Parâmetro | Tipo    | Descrição               |
| ----------------- | ------- | ----------------------- |
| success           | boolean | Status da operação      |
| message           | string  | Mensagem de confirmação |

**Formulário de Contato**

```
POST /api/contact
```

Request:

| Nome do Parâmetro | Tipo   | Obrigatório | Descrição        |
| ----------------- | ------ | ----------- | ---------------- |
| name              | string | true        | Nome do contato  |
| email             | string | true        | Email do contato |
| phone             | string | false       | Telefone         |
| message           | string | true        | Mensagem         |
| subject           | string | false       | Assunto          |

## 5. Modelo de Dados

### 5.1 Tabela: projects

| Campo         | Tipo      | Descrição                           |
| ------------- | --------- | ----------------------------------- |
| id            | UUID      | Identificador único (PK)            |
| name          | TEXT      | Nome do projeto                     |
| type          | TEXT      | Tipo (residencial, comercial)       |
| capacity      | INTEGER   | Capacidade em garrafas              |
| year          | INTEGER   | Ano de execução                     |
| description   | TEXT      | Descrição técnica detalhada         |
| image_url     | TEXT      | URL da imagem principal             |
| specifications| JSONB     | Especificações de climatização      |
| featured      | BOOLEAN   | Se é projeto em destaque            |
| created_at    | TIMESTAMP | Data de criação                     |
| updated_at    | TIMESTAMP | Data da última atualização          |

### 5.2 Tabela: project_images

| Campo      | Tipo      | Descrição                    |
| ---------- | --------- | ---------------------------- |
| id         | UUID      | Identificador único (PK)     |
| project_id | UUID      | Referência ao projeto (FK)   |
| url        | TEXT      | URL da imagem                |
| alt_text   | TEXT      | Texto alternativo            |
| order      | INTEGER   | Ordem de exibição            |

### 5.3 Tabela: services

| Campo       | Tipo | Descrição                |
| ----------- | ---- | ------------------------ |
| id          | UUID | Identificador único (PK) |
| name        | TEXT | Nome do serviço          |
| description | TEXT | Descrição do serviço     |
| category    | TEXT | Categoria do serviço     |

### 5.4 Tabela: newsletter_subscribers

| Campo           | Tipo      | Descrição                    |
| --------------- | --------- | ---------------------------- |
| id              | UUID      | Identificador único (PK)     |
| email           | TEXT      | Email do assinante           |
| name            | TEXT      | Nome do assinante            |
| active          | BOOLEAN   | Status da assinatura         |
| subscribed_at   | TIMESTAMP | Data de inscrição            |
| unsubscribed_at | TIMESTAMP | Data de cancelamento         |

### 5.5 Tabela: contact_messages

| Campo      | Tipo      | Descrição                    |
| ---------- | --------- | ---------------------------- |
| id         | UUID      | Identificador único (PK)     |
| name       | TEXT      | Nome do contato              |
| email      | TEXT      | Email do contato             |
| phone      | TEXT      | Telefone                     |
| subject    | TEXT      | Assunto                      |
| message    | TEXT      | Mensagem                     |
| read       | BOOLEAN   | Status de leitura            |
| created_at | TIMESTAMP | Data de criação              |

### 5.2 Linguagem de Definição de Dados

**Tabela de Projetos (projects)**

```sql
-- Criar tabela
CREATE TABLE projects (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    name TEXT NOT NULL,
    type TEXT NOT NULL CHECK (type IN ('residencial', 'comercial')),
    capacity INTEGER NOT NULL,
    year INTEGER CHECK (year >= 1900 AND year <= EXTRACT(YEAR FROM CURRENT_DATE)),
    description TEXT,
    image_url TEXT,
    specifications JSONB,
    featured BOOLEAN DEFAULT false,
    created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW(),
    updated_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);

-- Criar índices
CREATE INDEX idx_projects_type ON projects(type);
CREATE INDEX idx_projects_featured ON projects(featured) WHERE featured = true;
CREATE INDEX idx_projects_year ON projects(year);

-- Dados iniciais
INSERT INTO projects (name, type, capacity, year, description, specifications, featured) VALUES
('Adega Residencial Premium', 'residencial', 480, 2023, 'Adega climatizada residencial com capacidade para 480 garrafas e sistema de controle de temperatura e umidade.', '{"temperatura": "12-18°C", "umidade": "60-70%", "sistema": "Split inverter"}', true),
('Adega Comercial Restaurante', 'comercial', 1200, 2023, 'Sistema de climatização para restaurante de alta gastronomia com controle automático.', '{"temperatura": "14-16°C", "umidade": "65-75%", "sistema": "Central de ar"}', true),
('Adega Residencial Compacta', 'residencial', 150, 2022, 'Solução compacta para apartamentos modernos com design integrado.', '{"temperatura": "12-16°C", "umidade": "65-70%", "sistema": "Mini split"}', false);
```

**Tabela de Newsletter (newsletter\_subscribers)**

```sql
-- Criar tabela
CREATE TABLE newsletter_subscribers (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    email VARCHAR(255) UNIQUE NOT NULL,
    name VARCHAR(255),
    active BOOLEAN DEFAULT true,
    subscribed_at TIMESTAMP WITH TIME ZONE DEFAULT NOW(),
    unsubscribed_at TIMESTAMP WITH TIME ZONE
);

-- Criar índices
CREATE INDEX idx_newsletter_email ON newsletter_subscribers(email);
CREATE INDEX idx_newsletter_active ON newsletter_subscribers(active) WHERE active = true;

-- Permissões Supabase
GRANT SELECT ON newsletter_subscribers TO anon;
GRANT ALL PRIVILEGES ON newsletter_subscribers TO authenticated;
```

**Tabela de Mensagens de Contato (contact\_messages)**

```sql
-- Criar tabela
CREATE TABLE contact_messages (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    name VARCHAR(255) NOT NULL,
    email VARCHAR(255) NOT NULL,
    phone VARCHAR(50),
    subject VARCHAR(255),
    message TEXT NOT NULL,
    read BOOLEAN DEFAULT false,
    created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);

-- Criar índices
CREATE INDEX idx_contact_created_at ON contact_messages(created_at DESC);
CREATE INDEX idx_contact_read ON contact_messages(read);

-- Permissões Supabase
GRANT INSERT ON contact_messages TO anon;
GRANT ALL PRIVILEGES ON contact_messages TO authenticated;
```

**Tabela de Imagens de Projetos (project_images)**

```sql
-- Criar tabela
CREATE TABLE project_images (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    project_id UUID REFERENCES projects(id) ON DELETE CASCADE,
    url TEXT NOT NULL,
    alt_text TEXT,
    order_index INTEGER DEFAULT 0,
    created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);

-- Criar índices
CREATE INDEX idx_project_images_project_id ON project_images(project_id);
CREATE INDEX idx_project_images_order ON project_images(project_id, order_index);
```

**Tabela de Serviços (services)**

```sql
-- Criar tabela
CREATE TABLE services (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    name TEXT NOT NULL,
    description TEXT,
    category TEXT,
    active BOOLEAN DEFAULT true,
    created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);

-- Criar índices
CREATE INDEX idx_services_category ON services(category);
CREATE INDEX idx_services_active ON services(active) WHERE active = true;

-- Dados iniciais
INSERT INTO services (name, description, category) VALUES
('Climatização de Adegas', 'Sistemas completos de controle de temperatura e umidade para adegas residenciais e comerciais.', 'climatizacao'),
('Projetos Arquitetônicos', 'Desenvolvimento de projetos personalizados para adegas climatizadas.', 'projeto'),
('Consultoria Técnica', 'Assessoria especializada em conservação de vinhos e sistemas de climatização.', 'consultoria');
```

### 5.3 Permissões do Supabase

```sql
-- Habilitar RLS (Row Level Security)
ALTER TABLE projects ENABLE ROW LEVEL SECURITY;
ALTER TABLE project_images ENABLE ROW LEVEL SECURITY;
ALTER TABLE services ENABLE ROW LEVEL SECURITY;
ALTER TABLE newsletter_subscribers ENABLE ROW LEVEL SECURITY;
ALTER TABLE contact_messages ENABLE ROW LEVEL SECURITY;

-- Políticas para projects (leitura pública)
CREATE POLICY "Projetos são visíveis para todos" ON projects
    FOR SELECT USING (true);

-- Políticas para project_images (leitura pública)
CREATE POLICY "Imagens de projetos são visíveis para todos" ON project_images
    FOR SELECT USING (true);

-- Políticas para services (leitura pública)
CREATE POLICY "Serviços são visíveis para todos" ON services
    FOR SELECT USING (active = true);

-- Políticas para newsletter (inserção pública)
CREATE POLICY "Qualquer um pode se inscrever na newsletter" ON newsletter_subscribers
    FOR INSERT WITH CHECK (true);

-- Políticas para contato (inserção pública)
CREATE POLICY "Qualquer um pode enviar mensagem de contato" ON contact_messages
    FOR INSERT WITH CHECK (true);

-- Conceder permissões aos roles
GRANT SELECT ON projects TO anon, authenticated;
GRANT SELECT ON project_images TO anon, authenticated;
GRANT SELECT ON services TO anon, authenticated;
GRANT INSERT ON newsletter_subscribers TO anon, authenticated;
GRANT INSERT ON contact_messages TO anon, authenticated;
```

