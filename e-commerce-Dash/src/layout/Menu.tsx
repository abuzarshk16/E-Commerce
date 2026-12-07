import { useState } from 'react';
import { useTheme } from '@mui/material';
import {
    ChevronDown,
    CircleUserRound,
    Images,
    LayoutDashboard,
    Layers3,
    Package,
    ShoppingCart,
    Tags,
    type LucideIcon,
} from 'lucide-react';
import { NavLink, useLocation } from 'react-router';
import { MenuProps, useSidebarState, useTranslate } from 'react-admin';

import {
    Collapsible,
    CollapsibleContent,
    CollapsibleTrigger,
} from '../components/ui/collapsible';
import { Button } from '../components/ui/button';
import { cn } from '../lib/utils';

type MenuName = 'sales' | 'catalog' | 'account';

type MenuItem = {
    path: string;
    label: string;
    icon: LucideIcon;
};

type MenuGroup = {
    id: MenuName;
    label: string;
    icon: LucideIcon;
    items: MenuItem[];
};

const menuGroups: MenuGroup[] = [
    {
        id: 'sales',
        label: 'pos.menu.sales',
        icon: ShoppingCart,
        items: [
            {
                path: '/orders',
                label: 'pos.menu.orders',
                icon: ShoppingCart,
            },
        ],
    },
    {
        id: 'catalog',
        label: 'pos.menu.catalog',
        icon: Package,
        items: [
            {
                path: '/products',
                label: 'pos.menu.products',
                icon: Package,
            },
            {
                path: '/categories',
                label: 'pos.menu.categories',
                icon: Tags,
            },
            {
                path: '/banners',
                label: 'pos.menu.banners',
                icon: Images,
            },
            {
                path: '/subcategories',
                label: 'pos.menu.subcategories',
                icon: Layers3,
            },
        ],
    },
    {
        id: 'account',
        label: 'pos.menu.account',
        icon: CircleUserRound,
        items: [
            {
                path: '/users',
                label: 'pos.menu.my_profile',
                icon: CircleUserRound,
            },
        ],
    },
];

const Menu = ({ dense = false }: MenuProps) => {
    const [expanded, setExpanded] = useState<Record<MenuName, boolean>>({
        sales: true,
        catalog: true,
        account: true,
    });
    const translate = useTranslate();
    const [sidebarIsOpen] = useSidebarState();
    const location = useLocation();
    const theme = useTheme();
    const isDark = theme.palette.mode === 'dark';

    const textClass = isDark ? 'text-[#dce9f7]' : 'text-[#455367]';
    const hoverClass = isDark
        ? 'hover:bg-[#26384b] hover:text-[#f0f7ff]'
        : 'hover:bg-[#eff6ff] hover:text-[#2563eb]';
    const activeClass = isDark
        ? 'bg-[#1d3852] text-[#bfdbfe] shadow-sm'
        : 'bg-[#e0f2fe] text-[#0284c7] shadow-sm';
    const brandBorderClass = isDark
        ? 'border-[#304052]'
        : 'border-[#e5eef6]';
    const brandMarkClass = isDark
        ? 'bg-[#1d3852] text-[#bfdbfe]'
        : 'bg-[#e0f2fe] text-[#0284c7]';
    const brandTextClass = isDark ? 'text-[#f0f7ff]' : 'text-[#273849]';
    const mutedTextClass = isDark ? 'text-[#a9bdd1]' : 'text-[#8798aa]';
    const nestedBorderClass = isDark
        ? 'border-[#304052]'
        : 'border-[#dceaf5]';

    const navLinkClass = (isActive: boolean, nested = false) =>
        cn(
            'flex w-full items-center gap-3 rounded-lg text-sm font-medium no-underline transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#60a5fa]',
            dense ? 'h-9' : 'h-10',
            sidebarIsOpen ? 'justify-start px-3' : 'justify-center px-0',
            nested ? 'rounded-md' : '',
            isActive ? activeClass : cn(textClass, hoverClass),
        );

    return (
        <nav
            aria-label="Main navigation"
            className="flex min-h-full w-full flex-col gap-1 px-2 py-3"
        >
            <div
                className={cn(
                    'mb-3 flex items-center border-b pb-4 pt-1',
                    sidebarIsOpen
                        ? 'gap-3 px-2'
                        : 'justify-center px-0',
                    brandBorderClass,
                )}
            >
                <span
                    aria-hidden="true"
                    className={cn(
                        'flex size-9 shrink-0 items-center justify-center rounded-xl text-sm font-bold tracking-tight shadow-sm',
                        brandMarkClass,
                    )}
                >
                    G1
                </span>
                {sidebarIsOpen && (
                    <span className="min-w-0">
                        <span
                            className={cn(
                                'block truncate text-xs font-bold tracking-[0.16em]',
                                brandTextClass,
                            )}
                        >
                            GROUP1
                        </span>
                        <span
                            className={cn(
                                'mt-0.5 block text-[10px] font-medium tracking-[0.12em]',
                                mutedTextClass,
                            )}
                        >
                            ADMIN CONSOLE
                        </span>
                    </span>
                )}
            </div>
            {sidebarIsOpen && (
                <span
                    className={cn(
                        'px-3 pb-1 pt-1 text-[10px] font-semibold uppercase tracking-[0.16em]',
                        mutedTextClass,
                    )}
                >
                    Workspace
                </span>
            )}
            <NavLink
                to="/"
                end
                state={{ _scrollToTop: true }}
                title={
                    sidebarIsOpen
                        ? undefined
                        : translate('ra.page.dashboard')
                }
                className={({ isActive }) => navLinkClass(isActive)}
            >
                <LayoutDashboard
                    aria-hidden="true"
                    className="size-[18px] shrink-0"
                />
                <span className={sidebarIsOpen ? 'truncate' : 'sr-only'}>
                    {translate('ra.page.dashboard')}
                </span>
            </NavLink>

            {menuGroups.map(group => {
                const label = translate(group.label);
                const groupIsActive = group.items.some(
                    item =>
                        location.pathname === item.path ||
                        location.pathname.startsWith(`${item.path}/`),
                );
                const groupIsExpanded =
                    sidebarIsOpen && expanded[group.id];
                const GroupIcon = group.icon;

                return (
                    <Collapsible
                        key={group.id}
                        open={groupIsExpanded}
                        onOpenChange={isOpen =>
                            setExpanded(current => ({
                                ...current,
                                [group.id]: isOpen,
                            }))
                        }
                    >
                        <CollapsibleTrigger asChild>
                            <Button
                                type="button"
                                variant="ghost"
                                aria-label={label}
                                title={sidebarIsOpen ? undefined : label}
                                className={cn(
                                    'w-full gap-3',
                                    dense ? 'h-9' : 'h-10',
                                    sidebarIsOpen
                                        ? 'justify-start px-3'
                                        : 'justify-center px-0',
                                    groupIsActive
                                        ? activeClass
                                        : cn(textClass, hoverClass),
                                )}
                            >
                                <GroupIcon
                                    aria-hidden="true"
                                    className="size-[18px] shrink-0"
                                />
                                <span
                                    className={
                                        sidebarIsOpen
                                            ? 'min-w-0 flex-1 truncate text-left'
                                            : 'sr-only'
                                    }
                                >
                                    {label}
                                </span>
                                {sidebarIsOpen && (
                                    <ChevronDown
                                        aria-hidden="true"
                                        className={cn(
                                            'ml-auto size-4 shrink-0 text-[#8798aa] transition-transform duration-200',
                                            groupIsExpanded && 'rotate-180',
                                            isDark && 'text-[#a9bdd1]',
                                        )}
                                    />
                                )}
                            </Button>
                        </CollapsibleTrigger>
                        <CollapsibleContent className="overflow-hidden">
                            <div
                                className={cn(
                                    'ml-5 mt-1 flex flex-col gap-1 border-l pl-3',
                                    nestedBorderClass,
                                )}
                            >
                                {group.items.map(item => {
                                    const ItemIcon = item.icon;

                                    return (
                                        <NavLink
                                            key={item.path}
                                            to={item.path}
                                            state={{ _scrollToTop: true }}
                                            title={
                                                sidebarIsOpen
                                                    ? undefined
                                                    : translate(item.label)
                                            }
                                            className={({ isActive }) =>
                                                navLinkClass(isActive, true)
                                            }
                                        >
                                            <ItemIcon
                                                aria-hidden="true"
                                                className="size-4 shrink-0"
                                            />
                                            <span
                                                className={
                                                    sidebarIsOpen
                                                        ? 'truncate'
                                                        : 'sr-only'
                                                }
                                            >
                                                {translate(item.label)}
                                            </span>
                                        </NavLink>
                                    );
                                })}
                            </div>
                        </CollapsibleContent>
                    </Collapsible>
                );
            })}
        </nav>
    );
};

export default Menu;
