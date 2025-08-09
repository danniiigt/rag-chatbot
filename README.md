# Hospital Automatizado

Sistema de gestión hospitalaria automatizado con inteligencia artificial.

## Funcionalidades

- ✅ Autenticación completa con Supabase
- ✅ Registro de usuarios con verificación por email
- ✅ Inicio de sesión seguro
- ✅ Middleware de protección de rutas
- ✅ Interfaz moderna con Tailwind CSS
- ✅ Componentes UI reutilizables

## Configuración

### 1. Clonar el repositorio

```bash
git clone <repository-url>
cd automated-hospital
```

### 2. Instalar dependencias

```bash
pnpm install
```

### 3. Configurar variables de entorno

Crea un archivo `.env.local` en la raíz del proyecto:

```env
NEXT_PUBLIC_SUPABASE_URL=your_supabase_project_url
NEXT_PUBLIC_SUPABASE_ANON_KEY=your_supabase_anon_key
```

### 4. Configurar Supabase

1. Crea un proyecto en [Supabase](https://supabase.com)
2. En el SQL Editor, ejecuta el siguiente script para crear las tablas necesarias:

```sql
-- Crear tabla de perfiles
CREATE TABLE profiles (
  id UUID REFERENCES auth.users ON DELETE CASCADE PRIMARY KEY,
  email TEXT NOT NULL,
  full_name TEXT,
  avatar_url TEXT,
  created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW(),
  updated_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);

-- Habilitar RLS
ALTER TABLE profiles ENABLE ROW LEVEL SECURITY;

-- Política para que los usuarios solo puedan ver/editar su propio perfil
CREATE POLICY "Users can view own profile" ON profiles
  FOR SELECT USING (auth.uid() = id);

CREATE POLICY "Users can update own profile" ON profiles
  FOR UPDATE USING (auth.uid() = id);

CREATE POLICY "Users can insert own profile" ON profiles
  FOR INSERT WITH CHECK (auth.uid() = id);
```

3. Configura la URL de redirección en Authentication > Settings:
   - Site URL: `http://localhost:3000`
   - Redirect URLs: `http://localhost:3000/api/auth/callback`

### 5. Ejecutar el proyecto

```bash
pnpm dev
```

Abre [http://localhost:3000](http://localhost:3000) en tu navegador.

## Estructura del Proyecto

```
src/
├── app/
│   ├── (authenticated)/          # Rutas protegidas
│   │   ├── dashboard/
│   │   └── layout.tsx
│   ├── (unauthenticated)/        # Rutas públicas
│   │   ├── sign-in/
│   │   ├── sign-up/
│   │   ├── confirm-email/
│   │   ├── email-confirmed/
│   │   ├── email-verification-error/
│   │   └── layout.tsx
│   ├── api/
│   │   └── auth/
│   │       └── callback/
│   ├── globals.css
│   ├── layout.tsx
│   └── page.tsx
├── components/
│   ├── auth/
│   ├── forms/
│   └── ui/
├── lib/
│   ├── supabase/
│   ├── validations/
│   ├── constants.ts
│   └── utils.ts
├── providers/
└── middleware.ts
```

## Rutas Disponibles

- `/` - Página de inicio
- `/sign-in` - Iniciar sesión
- `/sign-up` - Crear cuenta
- `/confirm-email` - Confirmar email
- `/email-confirmed` - Email confirmado
- `/dashboard` - Panel principal (requiere autenticación)

## Tecnologías Utilizadas

- **Next.js 15** - Framework de React
- **Supabase** - Backend as a Service
- **Tailwind CSS** - Framework de CSS
- **TypeScript** - Tipado estático
- **Zod** - Validación de esquemas
- **Radix UI** - Componentes accesibles
- **Sonner** - Notificaciones toast

## Desarrollo

El proyecto incluye:

- ✅ Middleware de autenticación
- ✅ Validación de formularios con Zod
- ✅ Manejo de errores
- ✅ Componentes UI reutilizables
- ✅ Tipado completo con TypeScript
- ✅ Responsive design
