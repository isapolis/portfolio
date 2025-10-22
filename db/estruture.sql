--
-- PostgreSQL database dump
--

-- Dumped from database version 17.4
-- Dumped by pg_dump version 17.4

-- Started on 2025-10-13 11:58:21

SET statement_timeout = 0;
SET lock_timeout = 0;
SET idle_in_transaction_session_timeout = 0;
SET transaction_timeout = 0;
SET client_encoding = 'UTF8';
SET standard_conforming_strings = on;
SELECT pg_catalog.set_config('search_path', '', false);
SET check_function_bodies = false;
SET xmloption = content;
SET client_min_messages = warning;
SET row_security = off;

SET default_tablespace = '';

SET default_table_access_method = heap;

--
-- TOC entry 220 (class 1259 OID 33341)
-- Name: asistentes; Type: TABLE; Schema: public; Owner: postgres
--

CREATE TABLE public.asistentes (
    id integer NOT NULL,
    sub_comision_id integer,
    responsables character varying(500),
    apellidos_nombres character varying(200) NOT NULL,
    dni character varying(10),
    celular character varying(9),
    cargo character varying(200),
    comunidad_nativa character varying(100),
    distrito character varying(100),
    asistio boolean DEFAULT false,
    fecha_registro timestamp without time zone DEFAULT CURRENT_TIMESTAMP
);


ALTER TABLE public.asistentes OWNER TO postgres;

--
-- TOC entry 219 (class 1259 OID 33340)
-- Name: asistentes_id_seq; Type: SEQUENCE; Schema: public; Owner: postgres
--

CREATE SEQUENCE public.asistentes_id_seq
    AS integer
    START WITH 1
    INCREMENT BY 1
    NO MINVALUE
    NO MAXVALUE
    CACHE 1;


ALTER SEQUENCE public.asistentes_id_seq OWNER TO postgres;

--
-- TOC entry 4809 (class 0 OID 0)
-- Dependencies: 219
-- Name: asistentes_id_seq; Type: SEQUENCE OWNED BY; Schema: public; Owner: postgres
--

ALTER SEQUENCE public.asistentes_id_seq OWNED BY public.asistentes.id;


--
-- TOC entry 218 (class 1259 OID 33332)
-- Name: sub_comisiones; Type: TABLE; Schema: public; Owner: postgres
--

CREATE TABLE public.sub_comisiones (
    id integer NOT NULL,
    nombre character varying(50) NOT NULL,
    activo boolean DEFAULT true NOT NULL
);


ALTER TABLE public.sub_comisiones OWNER TO postgres;

--
-- TOC entry 217 (class 1259 OID 33331)
-- Name: sub_comisiones_id_seq; Type: SEQUENCE; Schema: public; Owner: postgres
--

CREATE SEQUENCE public.sub_comisiones_id_seq
    AS integer
    START WITH 1
    INCREMENT BY 1
    NO MINVALUE
    NO MAXVALUE
    CACHE 1;


ALTER SEQUENCE public.sub_comisiones_id_seq OWNER TO postgres;

--
-- TOC entry 4810 (class 0 OID 0)
-- Dependencies: 217
-- Name: sub_comisiones_id_seq; Type: SEQUENCE OWNED BY; Schema: public; Owner: postgres
--

ALTER SEQUENCE public.sub_comisiones_id_seq OWNED BY public.sub_comisiones.id;


--
-- TOC entry 4648 (class 2604 OID 33344)
-- Name: asistentes id; Type: DEFAULT; Schema: public; Owner: postgres
--

ALTER TABLE ONLY public.asistentes ALTER COLUMN id SET DEFAULT nextval('public.asistentes_id_seq'::regclass);


--
-- TOC entry 4646 (class 2604 OID 33335)
-- Name: sub_comisiones id; Type: DEFAULT; Schema: public; Owner: postgres
--

ALTER TABLE ONLY public.sub_comisiones ALTER COLUMN id SET DEFAULT nextval('public.sub_comisiones_id_seq'::regclass);


--
-- TOC entry 4657 (class 2606 OID 33350)
-- Name: asistentes asistentes_pkey; Type: CONSTRAINT; Schema: public; Owner: postgres
--

ALTER TABLE ONLY public.asistentes
    ADD CONSTRAINT asistentes_pkey PRIMARY KEY (id);


--
-- TOC entry 4653 (class 2606 OID 33339)
-- Name: sub_comisiones sub_comisiones_nombre_key; Type: CONSTRAINT; Schema: public; Owner: postgres
--

ALTER TABLE ONLY public.sub_comisiones
    ADD CONSTRAINT sub_comisiones_nombre_key UNIQUE (nombre);


--
-- TOC entry 4655 (class 2606 OID 33337)
-- Name: sub_comisiones sub_comisiones_pkey; Type: CONSTRAINT; Schema: public; Owner: postgres
--

ALTER TABLE ONLY public.sub_comisiones
    ADD CONSTRAINT sub_comisiones_pkey PRIMARY KEY (id);


--
-- TOC entry 4651 (class 1259 OID 33357)
-- Name: idx_sub_comisiones_activo; Type: INDEX; Schema: public; Owner: postgres
--

CREATE INDEX idx_sub_comisiones_activo ON public.sub_comisiones USING btree (activo);


--
-- TOC entry 4658 (class 2606 OID 33351)
-- Name: asistentes asistentes_sub_comision_id_fkey; Type: FK CONSTRAINT; Schema: public; Owner: postgres
--

ALTER TABLE ONLY public.asistentes
    ADD CONSTRAINT asistentes_sub_comision_id_fkey FOREIGN KEY (sub_comision_id) REFERENCES public.sub_comisiones(id) ON DELETE SET NULL;


-- Completed on 2025-10-13 11:58:21

--
-- PostgreSQL database dump complete
--

