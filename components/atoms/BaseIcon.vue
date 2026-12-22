<script setup lang="ts">
import { Search, Heart, ShoppingBag, User, Menu, X, ArrowRight, ChevronLeft, ChevronRight, Plus, Minus, Check, SlidersHorizontal, Trash2, MapPin, Package, Droplets, Sun, Sparkles, Brush, Flower2, ShieldCheck, Instagram, Mail, Eye } from 'lucide-vue-next'
const icons={search:Search,heart:Heart,bag:ShoppingBag,user:User,menu:Menu,x:X,arrow:ArrowRight,left:ChevronLeft,right:ChevronRight,plus:Plus,minus:Minus,check:Check,filter:SlidersHorizontal,trash:Trash2,pin:MapPin,package:Package,droplets:Droplets,sun:Sun,sparkles:Sparkles,brush:Brush,flower:Flower2,shield:ShieldCheck,instagram:Instagram,mail:Mail,eye:Eye}
defineProps<{name:keyof typeof icons;size?:number}>()
</script>
<template><component :is="icons[name]" :size="size||20" :stroke-width="1.65" aria-hidden="true"/></template>
