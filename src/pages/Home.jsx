import React, { useState } from 'react'
import images1 from '../assets/images.jpg';
import { motion } from 'framer-motion';
import { useAuth } from '../lib/context';
import supabase from '../lib/supabase';
import { useNavigate } from 'react-router-dom';

function Home() {
  return (
    <main className='min-h-screen bg-slate-50 text-slate-900'>
      <section className='relative overflow-hidden'>
        <div className='absolute inset-0 pointer-events-none' />
        <div className='relative max-w-7xl mx-auto px-4 py-16 sm:px-6 lg:px-8'>
          <div className='grid gap-12 items-center lg:grid-cols-2'>
            <div className='space-y-6'>
              <span className='inline-flex items-center rounded-full bg-emerald-100 px-4 py-1 text-sm font-semibold text-emerald-700 ring-1 ring-emerald-200'>
                Premium aromatherapy designed for every mood
              </span>
              <h1 className='text-4xl md:text-5xl lg:text-6xl font-extrabold tracking-tight text-slate-900'>
                Aromentro
                <span className='block text-emerald-600'>Your choice, our pleasure.</span>
              </h1>
              <p className='max-w-xl text-lg leading-8 text-slate-700'>
                Experience handcrafted scents, curated collections, and soothing rituals that transform any space into a calming, sophisticated retreat.
              </p>
              <div className='flex flex-col gap-4 md:flex-row'>
                <button className='inline-flex items-center justify-center rounded-full bg-emerald-600 px-8 py-3 text-base font-semibold text-white shadow-lg shadow-emerald-600/25 transition hover:bg-emerald-700'>
                  Shop Now
                </button>
                <button className='inline-flex items-center justify-center rounded-full border border-slate-300 bg-white px-8 py-3 text-base font-semibold text-slate-900 transition hover:bg-slate-100'>
                  Explore Services
                </button>
              </div>
              <motion.div 
              initial={{ opacity: 0, scale: 0.5 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.5 }}
              className='grid gap-4 sm:grid-cols-3'>
                <div className='rounded-3xl border border-slate-200 bg-white p-5 shadow-sm shadow-slate-200/50'>
                  <p className='text-3xl font-bold text-emerald-600'>10k+</p>
                  <p className='mt-2 text-sm font-medium text-slate-600'>Customers worldwide</p>
                </div>
                <div className='rounded-3xl border border-slate-200 bg-white p-5 shadow-sm shadow-slate-200/50'>
                  <p className='text-3xl font-bold text-emerald-600'>40+</p>
                  <p className='mt-2 text-sm font-medium text-slate-600'>Unique scent journeys</p>
                </div>
                <div className='rounded-3xl border border-slate-200 bg-white p-5 shadow-sm shadow-slate-200/50'>
                  <p className='text-3xl font-bold text-emerald-600'>70+</p>
                  <p className='mt-2 text-sm font-medium text-slate-600'>5-star reviews</p>
                </div>
              </motion.div>
            </div>
            <div className='relative'>
              <div className='overflow-hidden rounded-4xl bg-white shadow-2xl shadow-slate-200/70'>
                <img src={images1} alt='Aromatherapy set' className='h-full w-full object-cover' />
              </div>
              <div className='absolute bottom-0 left-0 right-0 mx-auto -mb-10 hidden max-w-sm rounded-3xl border border-white bg-white/90 p-5 shadow-2xl shadow-slate-300/60 sm:block'>
                <p className='text-sm uppercase tracking-[0.24em] text-slate-500'>Featured Collection</p>
                <p className='mt-2 text-lg font-semibold text-slate-900'>Signature Green Glow</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className='bg-white py-14'>
        <div className='max-w-6xl mx-auto px-4 sm:px-6 lg:px-8'>
          <div className='grid gap-6 md:grid-cols-2 lg:grid-cols-4'>
            <div className='rounded-[1.75rem] border border-slate-200 bg-slate-50 p-8 shadow-sm shadow-slate-200/50'>
              <p className='text-3xl font-semibold text-emerald-600'>Wellness Rituals</p>
              <p className='mt-3 text-sm leading-6 text-slate-600'>Curated blends for relaxation, focus, and joyful moments.</p>
            </div>
            <div className='rounded-[1.75rem] border border-slate-200 bg-slate-50 p-8 shadow-sm shadow-slate-200/50'>
              <p className='text-3xl font-semibold text-emerald-600'>Custom Blends</p>
              <p className='mt-3 text-sm leading-6 text-slate-600'>Build your own signature scent with expert guidance.</p>
            </div>
            <div className='rounded-[1.75rem] border border-slate-200 bg-slate-50 p-8 shadow-sm shadow-slate-200/50'>
              <p className='text-3xl font-semibold text-emerald-600'>Fast Delivery</p>
              <p className='mt-3 text-sm leading-6 text-slate-600'>Premium packaging and shipping for every order.</p>
            </div>
            <div className='rounded-[1.75rem] border border-slate-200 bg-slate-50 p-8 shadow-sm shadow-slate-200/50'>
              <p className='text-3xl font-semibold text-emerald-600'>Gift Ready</p>
              <p className='mt-3 text-sm leading-6 text-slate-600'>Beautiful sets for celebrations, wellness, and home styling.</p>
            </div>
          </div>
        </div>
      </section>

      <section className='py-16'>
        <div className='max-w-6xl mx-auto px-4 sm:px-6 lg:px-8'>
          <div className='rounded-4xl bg-emerald-600 px-8 py-12 text-white shadow-2xl shadow-emerald-500/30 sm:px-12'>
            <div className='grid gap-8 lg:grid-cols-3 lg:items-center'>
              <div className='lg:col-span-2'>
                <p className='text-sm font-semibold uppercase tracking-[0.24em] text-emerald-100'>Ready to refresh your space?</p>
                <h2 className='mt-4 text-3xl font-bold tracking-tight sm:text-4xl'>Bring home luxurious scent experiences with effortless style.</h2>
                <p className='mt-4 max-w-2xl text-sm leading-7 text-emerald-100/95'>Shop our bestselling collections or build a custom fragrance package for your home, studio, or gift basket.</p>
              </div>
              <div className='flex items-center justify-start lg:justify-end'>
                <button className='inline-flex items-center justify-center rounded-full bg-white px-8 py-3 text-base font-semibold text-emerald-700 shadow-lg shadow-emerald-700/20 transition hover:bg-slate-100'>
                  Browse Collections
                </button>
              </div>
            </div>
          </div>
        </div>
      </section>
    </main>
  )
}

export default Home
