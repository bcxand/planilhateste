import { useMemo, useCallback, useState } from 'react'
import {
    TrendingUp,
    TrendingDown,
    Wallet,
    Target,
    Bell,
    Users,
    ArrowUpRight,
    ArrowDownRight,
    ShoppingCart,
    Zap,
    Home,
    Car,
    Coffee,
    Smartphone,
    Circle,
    CheckCircle2,
    Clock,
    Sparkles,
} from 'lucide-react'
import {
    AreaChart,
    Area,
    Line,
    XAxis,
    YAxis,
    CartesianGrid,
    Tooltip,
    ResponsiveContainer,
    ComposedChart,
    Legend,
} from 'recharts'
import { motion } from 'framer-motion'

// ============================================================================
// TYPES & INTERFACES
// ============================================================================

interface Transaction {
    id: string
    type: 'income' | 'expense'
    category: string
    amount: number
    description: string
    date: string
    tag: 'Fixed' | 'Variable'
    icon: React.ElementType
}

interface FamilyMember {
    id: string
    name: string
    avatar: string
    online: boolean
    contributedThisMonth: boolean
}

interface Goal {
    id: string
    name: string
    current: number
    target: number
    avgMonthlyDeposit: number
    deadline: string
}

interface Alert {
    id: string
    type: 'warning' | 'success' | 'info'
    message: string
    date: string
}

interface ChartDataPoint {
    month: string
    income: number
    expense: number
}

// ============================================================================
// MOCK DATA
// ============================================================================

const mockChartData: ChartDataPoint[] = [
    { month: 'Jan', income: 15000, expense: 8500 },
    { month: 'Fev', income: 18000, expense: 9200 },
    { month: 'Mar', income: 16500, expense: 8800 },
    { month: 'Abr', income: 19000, expense: 9500 },
    { month: 'Mai', income: 21000, expense: 10200 },
    { month: 'Jun', income: 22500, expense: 9800 },
]

const mockTransactions: Transaction[] = [
    {
        id: '1',
        type: 'income',
        category: 'Salário',
        amount: 12500,
        description: 'Salário Mensal',
        date: '2026-02-01',
        tag: 'Fixed',
        icon: Wallet,
    },
    {
        id: '2',
        type: 'expense',
        category: 'Moradia',
        amount: 3200,
        description: 'Aluguel + Condomínio',
        date: '2026-02-01',
        tag: 'Fixed',
        icon: Home,
    },
    {
        id: '3',
        type: 'expense',
        category: 'Transporte',
        amount: 450,
        description: 'Uber / Gasolina',
        date: '2026-02-03',
        tag: 'Variable',
        icon: Car,
    },
    {
        id: '4',
        type: 'expense',
        category: 'Alimentação',
        amount: 280,
        description: 'Mercado',
        date: '2026-02-04',
        tag: 'Variable',
        icon: ShoppingCart,
    },
    {
        id: '5',
        type: 'expense',
        category: 'Lazer',
        amount: 150,
        description: 'Restaurante',
        date: '2026-02-05',
        tag: 'Variable',
        icon: Coffee,
    },
    {
        id: '6',
        type: 'income',
        category: 'Freelance',
        amount: 2800,
        description: 'Projeto Extra',
        date: '2026-02-05',
        tag: 'Variable',
        icon: Zap,
    },
]

const mockFamilyMembers: FamilyMember[] = [
    {
        id: '1',
        name: 'Bruno',
        avatar: 'https://api.dicebear.com/7.x/avataaars/svg?seed=Bruno',
        online: true,
        contributedThisMonth: true,
    },
    {
        id: '2',
        name: 'Maria',
        avatar: 'https://api.dicebear.com/7.x/avataaars/svg?seed=Maria',
        online: true,
        contributedThisMonth: true,
    },
    {
        id: '3',
        name: 'João',
        avatar: 'https://api.dicebear.com/7.x/avataaars/svg?seed=Joao',
        online: false,
        contributedThisMonth: false,
    },
]

const mockGoals: Goal[] = [
    {
        id: '1',
        name: 'Viagem para Europa',
        current: 18500,
        target: 35000,
        avgMonthlyDeposit: 2500,
        deadline: '2026-12-31',
    },
    {
        id: '2',
        name: 'Fundo de Emergência',
        current: 42000,
        target: 50000,
        avgMonthlyDeposit: 3000,
        deadline: '2026-08-31',
    },
]

const mockAlerts: Alert[] = [
    {
        id: '1',
        type: 'warning',
        message: 'Conta de energia vence em 3 dias',
        date: '2026-02-08',
    },
    {
        id: '2',
        type: 'success',
        message: 'Você economizou 15% mais que o mês passado!',
        date: '2026-02-05',
    },
    {
        id: '3',
        type: 'info',
        message: 'IA sugere: Reduza gastos com lazer em 10% para acelerar meta',
        date: '2026-02-04',
    },
]

// ============================================================================
// UTILITY FUNCTIONS
// ============================================================================

const formatCurrency = (value: number): string => {
    return new Intl.NumberFormat('pt-BR', {
        style: 'currency',
        currency: 'BRL',
    }).format(value)
}

const calculateHealthScore = (income: number, expense: number): number => {
    if (income === 0) return 0
    const ratio = (income - expense) / income
    return Math.min(Math.max(ratio * 100, 0), 100)
}

const getMonthsRemaining = (deadline: string): number => {
    const today = new Date()
    const target = new Date(deadline)
    const diffTime = target.getTime() - today.getTime()
    const diffMonths = Math.ceil(diffTime / (1000 * 60 * 60 * 24 * 30))
    return Math.max(diffMonths, 0)
}

// ============================================================================
// SUB-COMPONENTS
// ============================================================================

/**
 * HEADER WITH FAMILY MEMBER SYNCED STACK
 */
const DashboardHeader: React.FC<{ members: FamilyMember[] }> = ({ members }) => {
    return (
        <header className="neo-glass rounded-2xl p-6 mb-6 animate-fade-in">
            <div className="flex items-center justify-between">
                <div>
                    <h1 className="text-3xl md:text-4xl font-black text-slate-900 tracking-tight">
                        FinancePro
                    </h1>
                    <p className="text-slate-500 text-sm mt-1">
                        Gestão Inteligente de Patrimônio Familiar
                    </p>
                </div>

                {/* Family Member Stack */}
                <div className="flex items-center gap-3">
                    <div className="flex -space-x-3">
                        {members.map((member, index) => (
                            <div
                                key={member.id}
                                className="relative group"
                                style={{ zIndex: members.length - index }}
                            >
                                <div
                                    className={`w-12 h-12 rounded-full border-3 ${member.contributedThisMonth
                                            ? 'border-emerald-400'
                                            : 'border-slate-300'
                                        } bg-white overflow-hidden transition-transform group-hover:scale-110 group-hover:z-50`}
                                >
                                    <img
                                        src={member.avatar}
                                        alt={member.name}
                                        className="w-full h-full object-cover"
                                    />
                                </div>
                                {member.online && (
                                    <div className="absolute bottom-0 right-0 w-3.5 h-3.5 bg-emerald-500 border-2 border-white rounded-full"></div>
                                )}
                                <div className="absolute -bottom-8 left-1/2 -translate-x-1/2 opacity-0 group-hover:opacity-100 transition-opacity bg-slate-900 text-white text-xs px-2 py-1 rounded whitespace-nowrap z-50">
                                    {member.name}
                                </div>
                            </div>
                        ))}
                    </div>
                    <div className="text-right">
                        <p className="text-xs text-slate-500">Família</p>
                        <p className="text-sm font-semibold text-slate-700">
                            {members.filter((m) => m.contributedThisMonth).length}/
                            {members.length} Contribuíram
                        </p>
                    </div>
                </div>
            </div>
        </header>
    )
}

/**
 * MAIN WALLET WIDGET (Dark Slate with Inner Glow)
 */
interface MainWalletProps {
    balance: number
    growth: number
    patrimony: number
    patrimonyTarget: number
}

const MainWallet: React.FC<MainWalletProps> = ({
    balance,
    growth,
    patrimony,
    patrimonyTarget,
}) => {
    const isNegative = balance < 0
    const progressPercentage = (patrimony / patrimonyTarget) * 100

    return (
        <div
            className={`neo-glass-dark rounded-3xl p-8 ${isNegative ? 'bg-rose-950/90 inner-glow-rose' : 'inner-glow-emerald'
                } relative overflow-hidden`}
        >
            {/* Decorative glow effect */}
            <div className="absolute top-0 right-0 w-64 h-64 bg-gradient-to-br from-emerald-500/20 to-transparent rounded-full blur-3xl"></div>

            <div className="relative z-10">
                <div className="flex items-center gap-2 mb-4">
                    <Wallet className="w-6 h-6 text-emerald-400" strokeWidth={2.5} />
                    <span className="text-slate-300 text-sm font-medium">
                        Saldo Líquido
                    </span>
                </div>

                <div className="mb-6">
                    <h2 className="text-5xl md:text-6xl font-black text-white tracking-tighter mb-2">
                        {formatCurrency(balance)}
                    </h2>
                    <div className="flex items-center gap-2">
                        {growth >= 0 ? (
                            <TrendingUp className="w-5 h-5 text-emerald-400" />
                        ) : (
                            <TrendingDown className="w-5 h-5 text-rose-400" />
                        )}
                        <span
                            className={`text-lg font-semibold ${growth >= 0 ? 'text-emerald-400' : 'text-rose-400'
                                }`}
                        >
                            {growth >= 0 ? '+' : ''}
                            {growth.toFixed(2)}%
                        </span>
                        <span className="text-slate-400 text-sm">vs mês anterior</span>
                    </div>
                </div>

                {/* Patrimony Progress */}
                <div>
                    <div className="flex justify-between items-center mb-2">
                        <span className="text-slate-300 text-sm">Progresso Patrimônio</span>
                        <span className="text-white font-semibold text-sm">
                            {formatCurrency(patrimony)} / {formatCurrency(patrimonyTarget)}
                        </span>
                    </div>
                    <div className="h-3 bg-slate-800 rounded-full overflow-hidden">
                        <div
                            className="h-full bg-gradient-to-r from-emerald-500 to-emerald-400 rounded-full transition-all duration-1000"
                            style={{ width: `${Math.min(progressPercentage, 100)}%` }}
                        ></div>
                    </div>
                    <p className="text-slate-400 text-xs mt-2">
                        {progressPercentage.toFixed(1)}% da meta anual
                    </p>
                </div>
            </div>
        </div>
    )
}

/**
 * INTELLIGENT HEALTH SCORE (Circular with Animation)
 */
const HealthScoreWidget: React.FC<{ score: number }> = ({ score }) => {
    const circumference = 2 * Math.PI * 54
    const offset = circumference - (score / 100) * circumference

    const getScoreColor = useCallback((score: number) => {
        if (score >= 70) return 'text-emerald-600'
        if (score >= 40) return 'text-yellow-600'
        return 'text-rose-600'
    }, [])

    const getScoreStatus = useCallback((score: number) => {
        if (score >= 70) return 'Excelente'
        if (score >= 40) return 'Moderado'
        return 'Atenção'
    }, [])

    return (
        <div className="neo-glass rounded-3xl p-8">
            <h3 className="text-lg font-bold text-slate-900 mb-6">
                Financial Health Score
            </h3>

            <div className="flex flex-col items-center">
                <div className="relative w-40 h-40">
                    <svg className="w-full h-full -rotate-90">
                        <circle
                            cx="80"
                            cy="80"
                            r="54"
                            stroke="currentColor"
                            strokeWidth="12"
                            fill="none"
                            className="text-slate-200"
                        />
                        <circle
                            cx="80"
                            cy="80"
                            r="54"
                            stroke="currentColor"
                            strokeWidth="12"
                            fill="none"
                            strokeDasharray={circumference}
                            strokeDashoffset={offset}
                            className={`${score >= 70
                                    ? 'text-emerald-500'
                                    : score >= 40
                                        ? 'text-yellow-500'
                                        : 'text-rose-500'
                                } transition-all duration-1000 ease-out`}
                            strokeLinecap="round"
                        />
                    </svg>
                    <div className="absolute inset-0 flex flex-col items-center justify-center">
                        <span
                            className={`text-4xl font-black tracking-tighter ${getScoreColor(
                                score
                            )}`}
                        >
                            {Math.round(score)}
                        </span>
                        <span className="text-xs text-slate-500 font-medium">/ 100</span>
                    </div>
                </div>

                <div className="mt-4 text-center">
                    <p className="text-sm font-semibold text-slate-700">
                        {getScoreStatus(score)}
                    </p>
                    <p className="text-xs text-slate-500 mt-1">
                        Baseado na relação receita/despesa
                    </p>
                </div>
            </div>
        </div>
    )
}

/**
 * SAAS MULTI-AREA CHART (Income vs Expense)
 */
const PerformanceChart: React.FC<{ data: ChartDataPoint[] }> = ({ data }) => {
    const CustomTooltip = useCallback(
        ({ active, payload }: any) => {
            if (active && payload && payload.length) {
                return (
                    <div className="neo-glass rounded-xl p-4 shadow-xl">
                        <p className="text-sm font-bold text-slate-900 mb-2">
                            {payload[0].payload.month}
                        </p>
                        <div className="space-y-1">
                            <p className="text-xs text-emerald-600 font-semibold">
                                Receita: {formatCurrency(payload[0].value)}
                            </p>
                            <p className="text-xs text-rose-600 font-semibold">
                                Despesa: {formatCurrency(payload[1].value)}
                            </p>
                        </div>
                    </div>
                )
            }
            return null
        },
        []
    )

    return (
        <div className="neo-glass rounded-3xl p-8">
            <h3 className="text-lg font-bold text-slate-900 mb-6">
                Performance Histórica
            </h3>

            <ResponsiveContainer width="100%" height={300}>
                <ComposedChart data={data}>
                    <defs>
                        <linearGradient id="incomeGradient" x1="0" y1="0" x2="0" y2="1">
                            <stop offset="0%" stopColor="#10b981" stopOpacity={0.8} />
                            <stop offset="95%" stopColor="#10b981" stopOpacity={0.1} />
                        </linearGradient>
                    </defs>
                    <CartesianGrid strokeDasharray="3 3" stroke="#e2e8f0" opacity={0.5} />
                    <XAxis
                        dataKey="month"
                        stroke="#64748b"
                        style={{ fontSize: '12px' }}
                    />
                    <YAxis
                        stroke="#64748b"
                        style={{ fontSize: '12px' }}
                        tickFormatter={(value) =>
                            new Intl.NumberFormat('pt-BR', {
                                notation: 'compact',
                                compactDisplay: 'short',
                            }).format(value)
                        }
                    />
                    <Tooltip content={<CustomTooltip />} />
                    <Legend />
                    <Area
                        type="monotone"
                        dataKey="income"
                        stroke="#10b981"
                        strokeWidth={2}
                        fill="url(#incomeGradient)"
                        name="Receita"
                    />
                    <Line
                        type="monotone"
                        dataKey="expense"
                        stroke="#f43f5e"
                        strokeWidth={2}
                        strokeDasharray="5 5"
                        dot={{ fill: '#f43f5e', r: 4 }}
                        name="Despesa"
                    />
                </ComposedChart>
            </ResponsiveContainer>
        </div>
    )
}

/**
 * NOTIFICATION HUB (Dynamic Alerts)
 */
const NotificationHub: React.FC<{ alerts: Alert[] }> = ({ alerts }) => {
    const getAlertIcon = useCallback((type: Alert['type']) => {
        switch (type) {
            case 'warning':
                return <Bell className="w-5 h-5 text-yellow-600" strokeWidth={2.5} />
            case 'success':
                return (
                    <CheckCircle2 className="w-5 h-5 text-emerald-600" strokeWidth={2.5} />
                )
            case 'info':
                return <Sparkles className="w-5 h-5 text-safira-600" strokeWidth={2.5} />
        }
    }, [])

    const getAlertBg = useCallback((type: Alert['type']) => {
        switch (type) {
            case 'warning':
                return 'bg-yellow-50 border-yellow-200'
            case 'success':
                return 'bg-emerald-50 border-emerald-200'
            case 'info':
                return 'bg-safira-50 border-safira-200'
        }
    }, [])

    return (
        <div className="neo-glass rounded-3xl p-8">
            <div className="flex items-center gap-2 mb-6">
                <Bell className="w-5 h-5 text-slate-700" strokeWidth={2.5} />
                <h3 className="text-lg font-bold text-slate-900">
                    Central de Notificações
                </h3>
            </div>

            <div className="space-y-3">
                {alerts.map((alert, index) => (
                    <motion.div
                        key={alert.id}
                        initial={{ opacity: 0, x: -20 }}
                        animate={{ opacity: 1, x: 0 }}
                        transition={{ delay: index * 0.1 }}
                        className={`${getAlertBg(
                            alert.type
                        )} border rounded-xl p-4 flex items-start gap-3 hover:shadow-md transition-shadow`}
                    >
                        {getAlertIcon(alert.type)}
                        <div className="flex-1">
                            <p className="text-sm font-medium text-slate-900">
                                {alert.message}
                            </p>
                            <p className="text-xs text-slate-500 mt-1">{alert.date}</p>
                        </div>
                    </motion.div>
                ))}
            </div>
        </div>
    )
}

/**
 * GOALS TRACKER (Fat Progress Bars)
 */
const GoalsTracker: React.FC<{ goals: Goal[] }> = ({ goals }) => {
    return (
        <div className="neo-glass rounded-3xl p-8">
            <div className="flex items-center gap-2 mb-6">
                <Target className="w-5 h-5 text-slate-700" strokeWidth={2.5} />
                <h3 className="text-lg font-bold text-slate-900">Metas Financeiras</h3>
            </div>

            <div className="space-y-6">
                {goals.map((goal) => {
                    const progress = (goal.current / goal.target) * 100
                    const monthsLeft = getMonthsRemaining(goal.deadline)
                    const monthsNeeded = Math.ceil(
                        (goal.target - goal.current) / goal.avgMonthlyDeposit
                    )

                    return (
                        <div key={goal.id}>
                            <div className="flex justify-between items-start mb-3">
                                <div>
                                    <h4 className="font-bold text-slate-900">{goal.name}</h4>
                                    <p className="text-xs text-slate-500 mt-1">
                                        {formatCurrency(goal.current)} de {formatCurrency(goal.target)}
                                    </p>
                                </div>
                                <div className="text-right">
                                    <div className="flex items-center gap-1 text-slate-700">
                                        <Clock className="w-4 h-4" />
                                        <span className="text-sm font-semibold">
                                            {monthsNeeded} meses
                                        </span>
                                    </div>
                                    <p className="text-xs text-slate-500 mt-1">
                                        até a meta{monthsLeft < monthsNeeded && ' (atrasar)'}
                                    </p>
                                </div>
                            </div>

                            {/* Fat Progress Bar */}
                            <div className="relative h-6 bg-slate-200 rounded-full overflow-hidden">
                                <div
                                    className="h-full bg-gradient-to-r from-safira-600 via-safira-500 to-emerald-500 rounded-full transition-all duration-1000 flex items-center justify-end pr-3"
                                    style={{ width: `${Math.min(progress, 100)}%` }}
                                >
                                    <span className="text-white text-xs font-bold">
                                        {progress.toFixed(0)}%
                                    </span>
                                </div>
                            </div>

                            <p className="text-xs text-slate-500 mt-2">
                                Média mensal: {formatCurrency(goal.avgMonthlyDeposit)}
                            </p>
                        </div>
                    )
                })}
            </div>
        </div>
    )
}

/**
 * ACTIVITY LOG PRO (Transaction List with Hover Details)
 */
const ActivityLog: React.FC<{ transactions: Transaction[] }> = ({
    transactions,
}) => {
    return (
        <div className="neo-glass rounded-3xl p-8">
            <h3 className="text-lg font-bold text-slate-900 mb-6">
                Atividades Recentes
            </h3>

            <div className="space-y-3">
                {transactions.map((transaction, index) => {
                    const Icon = transaction.icon
                    return (
                        <motion.div
                            key={transaction.id}
                            initial={{ opacity: 0, y: 10 }}
                            animate={{ opacity: 1, y: 0 }}
                            transition={{ delay: index * 0.05 }}
                            className="flex items-center gap-4 p-4 rounded-xl hover:bg-slate-50 transition-all group cursor-pointer border border-transparent hover:border-slate-200"
                        >
                            <div
                                className={`w-12 h-12 rounded-xl flex items-center justify-center ${transaction.type === 'income'
                                        ? 'bg-emerald-100 text-emerald-600'
                                        : 'bg-rose-100 text-rose-600'
                                    }`}
                            >
                                <Icon className="w-6 h-6" strokeWidth={2.5} />
                            </div>

                            <div className="flex-1">
                                <div className="flex items-center gap-2">
                                    <p className="font-semibold text-slate-900">
                                        {transaction.description}
                                    </p>
                                    <span
                                        className={`text-xs px-2 py-0.5 rounded-full ${transaction.tag === 'Fixed'
                                                ? 'bg-slate-200 text-slate-700'
                                                : 'bg-blue-100 text-blue-700'
                                            }`}
                                    >
                                        {transaction.tag}
                                    </span>
                                </div>
                                <p className="text-xs text-slate-500 mt-1">
                                    {transaction.category} • {transaction.date}
                                </p>
                            </div>

                            <div className="text-right">
                                <p
                                    className={`font-black text-lg tracking-tighter ${transaction.type === 'income'
                                            ? 'text-emerald-600'
                                            : 'text-rose-600'
                                        }`}
                                >
                                    {transaction.type === 'income' ? '+' : '-'}
                                    {formatCurrency(transaction.amount)}
                                </p>
                                <div className="flex items-center justify-end gap-1 opacity-0 group-hover:opacity-100 transition-opacity">
                                    {transaction.type === 'income' ? (
                                        <ArrowUpRight className="w-4 h-4 text-emerald-600" />
                                    ) : (
                                        <ArrowDownRight className="w-4 h-4 text-rose-600" />
                                    )}
                                </div>
                            </div>
                        </motion.div>
                    )
                })}
            </div>
        </div>
    )
}

/**
 * EMPTY STATE (Artistic SVG Illustration)
 */
const EmptyState: React.FC = () => {
    return (
        <div className="neo-glass rounded-3xl p-16 text-center">
            <div className="flex justify-center mb-6">
                <svg
                    width="200"
                    height="200"
                    viewBox="0 0 200 200"
                    fill="none"
                    xmlns="http://www.w3.org/2000/svg"
                >
                    <circle
                        cx="100"
                        cy="100"
                        r="80"
                        stroke="#e2e8f0"
                        strokeWidth="2"
                        strokeDasharray="5 5"
                    />
                    <circle cx="100" cy="100" r="40" fill="#f1f5f9" />
                    <path
                        d="M100 70 L100 100 L120 110"
                        stroke="#64748b"
                        strokeWidth="6"
                        strokeLinecap="round"
                    />
                </svg>
            </div>
            <h3 className="text-2xl font-bold text-slate-900 mb-2">
                Nenhum dado encontrado
            </h3>
            <p className="text-slate-500 max-w-md mx-auto">
                Comece adicionando suas transações e metas para visualizar seu painel
                financeiro completo.
            </p>
        </div>
    )
}

/**
 * KPI CARDS (Mobile Snap Carousel)
 */
interface KPICardProps {
    title: string
    value: string
    change: number
    icon: React.ElementType
}

const KPICard: React.FC<KPICardProps> = ({ title, value, change, icon: Icon }) => {
    return (
        <div className="neo-glass rounded-2xl p-6 snap-center-item min-w-[280px] md:min-w-0">
            <div className="flex items-center justify-between mb-4">
                <div className="w-12 h-12 rounded-xl bg-gradient-to-br from-safira-500 to-emerald-500 flex items-center justify-center">
                    <Icon className="w-6 h-6 text-white" strokeWidth={2.5} />
                </div>
                <div
                    className={`flex items-center gap-1 ${change >= 0 ? 'text-emerald-600' : 'text-rose-600'
                        }`}
                >
                    {change >= 0 ? (
                        <TrendingUp className="w-4 h-4" />
                    ) : (
                        <TrendingDown className="w-4 h-4" />
                    )}
                    <span className="text-sm font-semibold">
                        {change >= 0 ? '+' : ''}
                        {change}%
                    </span>
                </div>
            </div>
            <p className="text-slate-500 text-sm mb-1">{title}</p>
            <p className="text-3xl font-black tracking-tighter text-slate-900">
                {value}
            </p>
        </div>
    )
}

// ============================================================================
// MAIN DASHBOARD COMPONENT
// ============================================================================

const Dashboard: React.FC = () => {
    // STATE
    const [showEmptyState] = useState(false)

    // MEMOIZED CALCULATIONS
    const totalIncome = useMemo(
        () =>
            mockTransactions
                .filter((t) => t.type === 'income')
                .reduce((sum, t) => sum + t.amount, 0),
        []
    )

    const totalExpense = useMemo(
        () =>
            mockTransactions
                .filter((t) => t.type === 'expense')
                .reduce((sum, t) => sum + t.amount, 0),
        []
    )

    const balance = useMemo(() => totalIncome - totalExpense, [totalIncome, totalExpense])

    const healthScore = useMemo(
        () => calculateHealthScore(totalIncome, totalExpense),
        [totalIncome, totalExpense]
    )

    const kpiData = useMemo(
        () => [
            {
                title: 'Receita Total',
                value: formatCurrency(totalIncome),
                change: 12.5,
                icon: TrendingUp,
            },
            {
                title: 'Despesas Totais',
                value: formatCurrency(totalExpense),
                change: -3.2,
                icon: TrendingDown,
            },
            {
                title: 'Economia',
                value: formatCurrency(balance),
                change: 8.7,
                icon: Wallet,
            },
        ],
        [totalIncome, totalExpense, balance]
    )

    // CALLBACKS
    const handleQuickAction = useCallback(() => {
        alert('Smart Input AI - Em breve!')
    }, [])

    if (showEmptyState) {
        return (
            <div className="container mx-auto px-4 py-8 max-w-7xl">
                <EmptyState />
            </div>
        )
    }

    return (
        <div className="container mx-auto px-4 py-8 max-w-7xl">
            {/* HEADER */}
            <DashboardHeader members={mockFamilyMembers} />

            {/* KPI CARDS - Mobile Snap Carousel */}
            <div className="mb-6 overflow-x-auto snap-x-container pb-4 md:overflow-visible">
                <div className="flex gap-6 md:grid md:grid-cols-3">
                    {kpiData.map((kpi, index) => (
                        <KPICard key={index} {...kpi} />
                    ))}
                </div>
            </div>

            {/* MAIN GRID */}
            <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 mb-6">
                {/* Main Wallet - Spans 2 columns on large screens */}
                <div className="lg:col-span-2">
                    <MainWallet
                        balance={balance}
                        growth={12.5}
                        patrimony={185000}
                        patrimonyTarget={250000}
                    />
                </div>

                {/* Health Score */}
                <div>
                    <HealthScoreWidget score={healthScore} />
                </div>
            </div>

            {/* PERFORMANCE CHART - Full Width */}
            <div className="mb-6">
                <PerformanceChart data={mockChartData} />
            </div>

            {/* NOTIFICATIONS & GOALS - Side by Side on Desktop */}
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 mb-6">
                <NotificationHub alerts={mockAlerts} />
                <GoalsTracker goals={mockGoals} />
            </div>

            {/* ACTIVITY LOG - Full Width */}
            <div>
                <ActivityLog transactions={mockTransactions} />
            </div>

            {/* FLOATING QUICK ACTION BUTTON */}
            <motion.button
                onClick={handleQuickAction}
                className="fixed bottom-8 right-8 w-16 h-16 bg-gradient-to-br from-safira-600 to-emerald-600 rounded-full shadow-2xl flex items-center justify-center text-white hover:scale-110 transition-transform z-50"
                whileHover={{ scale: 1.1 }}
                whileTap={{ scale: 0.95 }}
            >
                <Sparkles className="w-7 h-7" strokeWidth={2.5} />
            </motion.button>
        </div>
    )
}

export default Dashboard
