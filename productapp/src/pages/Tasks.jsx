import axios from 'axios';
import React, { useEffect, useRef, useState } from 'react';
import { useNavigate } from 'react-router-dom';

const Products = () => {
    const [products, setProducts] = useState([]);
    const [post, setPost] = useState({ title: '', desc: '' });
    const [isUpdate, setIsUpdate] = useState(false);
    const [loading, setLoading] = useState(false);
    const navigate = useNavigate();

    const titleRef = useRef('');
    const descRef = useRef('');
    const hiddenIdRef = useRef('');

    const authHeaders = {
        headers: {
            'Content-Type': 'application/json',
            'authorization': `Bearer ${localStorage.getItem('TOKEN')}`
        }
    };

    useEffect(() => {
        if (!localStorage.getItem('TOKEN')) {
            alert('Please login to view this page');
            navigate('/login');
        } else {
            getProducts();
        }
    }, []);

    const getProducts = async () => {
        setLoading(true);
        try {
            const response = await axios.get('http://localhost:3000/api/product/all', authHeaders);
            setProducts(response.data);
        } catch (error) {
            alert('Session expired. Please login again.');
            localStorage.clear();
            navigate('/login');
        } finally {
            setLoading(false);
        }
    };

    const handleChange = (e) => {
        setPost({ ...post, [e.target.name]: e.target.value });
    };

    const handleSubmit = async (e) => {
        e.preventDefault();
        try {
            const response = await axios.post('http://localhost:3000/api/product/add', post, authHeaders);
            alert(response.data?.message);
            setPost({ title: '', desc: '' });
            getProducts();
        } catch (error) {
            console.log(error);
        }
    };

    const showProduct = async (pid) => {
        try {
            const response = await axios.get(`http://localhost:3000/api/product/show/${pid}`, authHeaders);
            titleRef.current.value = response.data.title;
            descRef.current.value = response.data.description;
            hiddenIdRef.current.value = response.data._id;
            setIsUpdate(true);
        } catch (error) {
            console.log(error);
        }
    };

    const updateProduct = async () => {
        const dataToUpdate = {
            title: titleRef.current.value,
            desc: descRef.current.value
        };
        try {
            const response = await axios.put(
                `http://localhost:3000/api/product/update/${hiddenIdRef.current.value}`,
                dataToUpdate,
                authHeaders
            );
            alert(response.data?.message);
            setIsUpdate(false);
            titleRef.current.value = '';
            descRef.current.value = '';
            getProducts();
        } catch (error) {
            console.log(error);
        }
    };

    const deleteProduct = async () => {
        if (window.confirm('Are you sure you want to delete this task?')) {
            try {
                const response = await axios.delete(
                    `http://localhost:3000/api/product/delete/${hiddenIdRef.current.value}`,
                    authHeaders
                );
                alert(response.data?.message);
                setIsUpdate(false);
                titleRef.current.value = '';
                descRef.current.value = '';
                getProducts();
            } catch (error) {
                console.log(error);
            }
        }
    };

    const handleCancel = () => {
        setIsUpdate(false);
        titleRef.current.value = '';
        descRef.current.value = '';
    };

    return (
        <div>
            {/* Page Header */}
            <div className="d-flex justify-content-between align-items-center mb-4">
                <h3 className="mb-0">📋 My Tasks</h3>
                <span className="text-muted">Logged in as <strong>{localStorage.getItem('USER')}</strong></span>
            </div>

            {/* Loading */}
            {loading && <p className="text-center text-muted">Loading tasks...</p>}

            {/* Empty State */}
            {!loading && products.length === 0 && (
                <div className="alert alert-info text-center">
                    No tasks yet. Add your first task below!
                </div>
            )}

            {/* Product Cards Grid */}
            {!loading && products.length > 0 && (
                <div className="row row-cols-2 row-cols-sm-3 row-cols-md-4 g-3 mb-4">
                    {products.map((product, index) => (
                        <div className="col" key={product._id}>
                            <div className="card h-100 shadow-sm">
                                <div className="card-body d-flex flex-column justify-content-between p-3">
                                    <div>
                                        <div className="d-flex justify-content-between align-items-start mb-1">
                                            <span className="badge bg-secondary">#{index + 1}</span>
                                            <input
                                                type="radio"
                                                name="selectedProduct"
                                                onChange={() => showProduct(product._id)}
                                            />
                                        </div>
                                        <h6 className="card-title mt-2 mb-1" style={{ fontSize: '0.9rem' }}>
                                            {product.title}
                                        </h6>
                                        <p className="card-text text-muted" style={{
                                            fontSize: '0.78rem',
                                            display: '-webkit-box',
                                            WebkitLineClamp: 3,
                                            WebkitBoxOrient: 'vertical',
                                            overflow: 'hidden'
                                        }}>
                                            {product.description}
                                        </p>
                                    </div>
                                    <small className="text-muted" style={{ fontSize: '0.7rem' }}>
                                        🗓 {new Date(product.created).toLocaleDateString()}
                                    </small>
                                </div>
                            </div>
                        </div>
                    ))}
                </div>
            )}

            {/* Compact Add / Update / Delete Form */}
            <div className="card shadow-sm">
                <div className={`card-header py-2 text-white ${isUpdate ? 'bg-warning' : 'bg-primary'}`}>
                    <small className="fw-semibold">
                        {isUpdate ? '✏️ Update / Delete task' : '➕ Add New task'}
                    </small>
                </div>
                <div className="card-body py-2 px-3">
                    <form onSubmit={handleSubmit}>
                        <div className="row g-2 align-items-end">
                            <div className="col-sm-4">
                                <label className="form-label mb-1" style={{ fontSize: '0.78rem' }}>Title</label>
                                <input
                                    type="text"
                                    className="form-control form-control-sm"
                                    name="title"
                                    ref={titleRef}
                                    placeholder="task title"
                                    required={!isUpdate}
                                    onChange={handleChange}
                                />
                            </div>
                            <div className="col-sm-5">
                                <label className="form-label mb-1" style={{ fontSize: '0.78rem' }}>Description</label>
                                <input
                                    type="text"
                                    className="form-control form-control-sm"
                                    name="desc"
                                    ref={descRef}
                                    placeholder="Short description"
                                    required={!isUpdate}
                                    onChange={handleChange}
                                />
                            </div>
                            <input type="hidden" ref={hiddenIdRef} />
                            <div className="col-sm-3 d-flex gap-1">
                                {!isUpdate ? (
                                    <button type="submit" className="btn btn-primary btn-sm w-100">
                                        Add
                                    </button>
                                ) : (
                                    <>
                                        <button type="button" className="btn btn-warning btn-sm flex-fill" onClick={updateProduct}>Update</button>
                                        <button type="button" className="btn btn-danger btn-sm flex-fill" onClick={deleteProduct}>Delete</button>
                                        <button type="button" className="btn btn-secondary btn-sm" onClick={handleCancel}>✕</button>
                                    </>
                                )}
                            </div>
                        </div>
                    </form>
                </div>
            </div>
        </div>
    );
};

export default Products;